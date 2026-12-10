
const express = require("express");
const path = require("path");
const { spawn } = require("child_process");

const app = express();
const PORT = process.env.PORT || 3000;

// ==================================
// MIDDLEWARE
// ==================================

app.use(express.json({ limit: "10kb" }));

// Serve frontend files
app.use(express.static(path.join(__dirname, "../public")));

// ==================================
// PRODUCT INVENTORY
// ==================================

// Product IDs correspond to the COBOL program.

const products = {
    1: { name: "Artisan Wheat Bread", price: 4, stock: 25 },
    2: { name: "Spiced Pumpkin Pie", price: 7, stock: 15 },
    3: { name: "Classic Vanilla Cake", price: 12, stock: 10 },
    4: { name: "Cocoa Chip Cookies", price: 5, stock: 30 },
    5: { name: "24-Karat Golden Apple", price: 15, stock: 8 },
    6: { name: "Enchanted Notch Apple", price: 32, stock: 3 },
    7: { name: "Wildflower Honey Bottle", price: 6, stock: 20 },
    8: { name: "Fresh Milk Bucket", price: 8, stock: 12 }
};

const deliveryCodes = {
    pickup: 1,
    minecart: 2,
    elytra: 3,
    ender: 4
};

// ==================================
// API STATUS
// ==================================

app.get("/api/status", (req, res) => {
    res.json({
        success: true,
        message: "Kaedi's Lush Patisserie API is running!",
        backend: "Node.js + Express",
        calculator: "GNU COBOL"
    });
});

// ==================================
// COBOL ORDER PROCESSING
// ==================================

function runCobol(input) {

    return new Promise((resolve, reject) => {

        const executable = path.join(
            __dirname,
            "../cobol/order_processor"
        );

        const process = spawn(executable);

        let output = "";
        let errorOutput = "";

        process.stdout.on("data", data => {
            output += data.toString();
        });

        process.stderr.on("data", data => {
            errorOutput += data.toString();
        });

        process.on("error", error => {
            reject(new Error(
                "Could not start COBOL executable: " + error.message
            ));
        });

        process.on("close", code => {

            if (code !== 0) {
                reject(new Error(
                    errorOutput || "COBOL process failed."
                ));
                return;
            }

            resolve(output.trim());
        });

        // Send the order to COBOL
        process.stdin.end(input + "\n");
    });
}

// ==================================
// PLACE ORDER API
// ==================================

app.post("/api/order", async (req, res) => {

    try {

        const { items, delivery } = req.body;

        // Validate request structure
        if (!Array.isArray(items) || !delivery) {
            return res.status(400).json({
                success: false,
                message: "Invalid order information."
            });
        }

        if (items.length === 0 || items.length > 8) {
            return res.status(400).json({
                success: false,
                message: "Your basket must contain at least one item."
            });
        }

        // Initialize all product quantities to zero
        const quantities = Array(8).fill(0);

        // Validate products and quantities
        for (const item of items) {

            const product = products[item.id];

            if (!product) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid product ID."
                });
            }

            if (
                !Number.isSafeInteger(item.quantity) ||
                item.quantity < 1
            ) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid product quantity."
                });
            }

            quantities[item.id - 1] += item.quantity;
        }

        // Validate delivery method
        const deliveryCode = deliveryCodes[delivery];

        if (!deliveryCode) {
            return res.status(400).json({
                success: false,
                message: "Invalid delivery method."
            });
        }

        // Convert quantities into COBOL input
        const cobolInput = [
            ...quantities,
            deliveryCode
        ].join(",");

        // Run actual COBOL calculations
        const result = await runCobol(cobolInput);

        const parts = result.split("|");

        // Handle COBOL validation errors
        if (parts[0] === "ERROR") {

            if (parts[1] === "STOCK") {

                const productId = Number(parts[2]);

                return res.status(400).json({
                    success: false,
                    message: `Insufficient stock for ${products[productId]?.name || "product"}.`
                });
            }

            return res.status(400).json({
                success: false,
                message: parts[1] === "DELIVERY"
                    ? "Invalid delivery method."
                    : "Invalid order input."
            });
        }

        if (parts.length !== 4 || parts[0] !== "OK") {
            throw new Error("Unexpected response from COBOL.");
        }

        const subtotal = Number(parts[1]);
        const deliveryFee = Number(parts[2]);
        const total = Number(parts[3]);

        if (![subtotal, deliveryFee, total].every(Number.isSafeInteger)) {
            throw new Error("Invalid numerical result from COBOL.");
        }

        // Return the official COBOL calculations
        res.json({
            success: true,
            message: "Order successfully calculated!",
            items: items.map(item => ({
                id: item.id,
                name: products[item.id].name,
                quantity: item.quantity,
                unitPrice: products[item.id].price
            })),
            delivery: delivery,
            subtotal: subtotal,
            deliveryFee: deliveryFee,
            total: total,
            currency: "Emeralds",
            calculatedBy: "GNU COBOL"
        });

    } catch (error) {

        console.error("ORDER ERROR:", error);

        res.status(500).json({
            success: false,
            message: "Unable to process your order. Please try again."
        });
    }
});

// ==================================
// START SERVER
// ==================================

app.listen(PORT, "0.0.0.0", () => {

    console.log("-------------------------------------");
    console.log("+-+-+ KAEDI'S LUSH PATISSERIE +-+-+");
    console.log("Bakery server is running!");
    console.log(`http://localhost:${PORT}`);
    console.log("Backend: Node.js + Express");
    console.log("Calculator: GNU COBOL");
    console.log("-------------------------------------");

});
