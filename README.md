# Kaedi's Lush Patisserie

A Minecraft-inspired bakery storefront built with HTML, CSS, and JavaScript. An Express server serves the website and validates checkout requests; GNU COBOL calculates the verified order totals.

**Repository:** [Kaedi's Lush Patisserie](https://github.com/qwertikaedi/kaedis-lush-patisserie)

---

## How to run

You do not need to install Visual Studio Code, Node.js, or GNU COBOL on your computer to get started. You can work on this project directly in **GitHub Codespaces** through your browser.

### First, the three GitHub words

- **Fork** means create your own copy of this project in your GitHub account.
- **Codespaces** is an online coding workspace that runs in your browser.
- **Pull** means download newer changes from the original repository into your copy. You do not need to pull to start.

### Get your own copy and run the website

1. Open the [Kaedi's Lush Patisserie repository](https://github.com/qwertikaedi/kaedis-lush-patisserie).
2. Click **Fork** near the top-right corner, then select **Create fork**.
3. Open your newly created fork. Make sure you are working in your own repository, not the original one.
4. Click **Code → Codespaces → Create codespace on main**.
5. Wait for Codespaces to finish setting up. The project includes a `.devcontainer/devcontainer.json` configuration that automatically prepares the development environment.
6. Once setup is complete, open the terminal and run:

   ```bash
   npm start
   ```

7. Open the **Ports** tab and find port `3000`. Click its forwarded address to access the website.

Your bakery storefront should now be running!

**Important:** The Codespaces setup automatically installs GNU COBOL, installs the Node.js dependencies, and compiles the COBOL program. You only need to run `npm start` after the setup finishes.

The forwarded website link is temporary. Your Codespace must remain running for other people to access it.

---

## About the Project

Kaedi's Lush Patisserie is an online bakery storefront inspired by Minecraft's visual style, items, and world-building elements.

The website features a collection of bakery products presented through a themed shopping experience. Customers can browse products, add items to their cart, adjust quantities, choose a delivery method, and submit an order for calculation.

The project combines web development with COBOL programming:

- **HTML** structures the storefront and its content.
- **CSS** handles the layout, styling, responsiveness, and Minecraft-inspired appearance.
- **JavaScript** manages product displays, shopping cart interactions, and communication with the backend.
- **Node.js and Express** serve the website and handle API requests.
- **GNU COBOL** performs the final order and delivery fee calculations.

The purpose of this project is to demonstrate how different programming technologies can work together in one web application.

---

## Features

### Storefront

- Minecraft-inspired bakery theme and visual design.
- Responsive layout for different screen sizes.
- Product listings organized into categories.
- Custom PNG icons and animated GIF assets.
- Product descriptions, prices, and stock information.

### Shopping Cart

- Add products to the cart.
- Increase or decrease item quantities.
- Remove products from the cart.
- View the order subtotal.
- Select a delivery method.
- Calculate delivery fees and the final order total.

### Backend and Checkout

- Express server handles storefront requests and checkout operations.
- `GET /api/status` checks whether the backend is running.
- `POST /api/order` receives and validates checkout requests.
- Product IDs, quantities, delivery methods, and stock limits are validated by the backend.
- Validated order information is passed to the COBOL calculator.
- COBOL calculates the order subtotal, delivery fee, and total.
- The website displays the returned order summary.

---

## How the Website Works

The application uses three main parts: the frontend, the Node.js backend, and the COBOL calculator.

### 1. Frontend — HTML, CSS, and JavaScript

The frontend is the part visitors interact with through their browser.

**HTML (`public/index.html`)**

Provides the structure of the website, including the navigation bar, hero section, product listings, about section, and shopping cart.

**CSS (`public/css/style.css`)**

Controls the website's appearance, including colors, typography, spacing, product layouts, responsive behavior, and Minecraft-inspired styling.

**JavaScript (`public/js/app.js`)**

Handles the interactive features of the storefront, such as:

- Displaying products and their information.
- Filtering products by category.
- Adding products to the shopping cart.
- Updating item quantities.
- Removing items from the cart.
- Calculating the displayed cart subtotal.
- Sending checkout information to the backend.
- Displaying the returned checkout summary.

The frontend provides the shopping experience, but the backend is responsible for validating the submitted order and obtaining the final calculated totals.

### 2. Backend — Node.js and Express

The backend acts as the connection between the website and the COBOL program.

The Express server:

1. Serves the website's frontend files.
2. Receives API requests from the JavaScript application.
3. Validates the submitted product IDs and quantities.
4. Checks the configured stock limits.
5. Validates the selected delivery method.
6. Passes the validated order information to the COBOL executable.
7. Receives the calculation results.
8. Sends the order summary back to the frontend as JSON.

The server also provides an API status endpoint to check whether the application is running.

### 3. Order Calculator — GNU COBOL

GNU COBOL is responsible for performing the order calculations.

The COBOL source file is:

`cobol/order_processor.cbl`

When a valid checkout request reaches the backend, the Express server launches the compiled COBOL program and supplies the order information.

The COBOL program calculates:

- Order subtotal based on the submitted items and their prices.
- Delivery fee based on the selected delivery method.
- Final order total.

The calculation results are returned to the Node.js server, which sends them back to the frontend.

The COBOL program is compiled into an executable named:

`cobol/order_processor`

The executable is generated for the operating system and architecture of the environment where it is compiled.

### 4. Checkout Process

The following illustrates how an order travels through the application:

```text
CUSTOMER
   |
   v
Browses products and adds items to cart
   |
   v
Selects a delivery method
   |
   v
Clicks Checkout
   |
   v
FRONTEND (JavaScript)
   |
   | POST /api/order
   v
BACKEND (Node.js + Express)
   |
   | Validates products, quantities,
   | stock, and delivery method
   |
   v
COBOL ORDER CALCULATOR
   |
   | Calculates subtotal,
   | delivery fee, and total
   |
   v
BACKEND (Node.js + Express)
   |
   | Returns calculation results
   v
FRONTEND (JavaScript)
   |
   v
Displays the order summary
```

This separation allows the frontend to handle user interactions while the backend validates the order and COBOL performs the final calculations.

---

## Delivery Options

The storefront currently supports four delivery methods:

| Delivery method | Fee |
|---|---:|
| Pickup | 0 Emeralds |
| Minecart | 2 Emeralds |
| Elytra | 5 Emeralds |
| Ender | 10 Emeralds |

The delivery options and their corresponding fees are configured in the application. The backend validates the selected delivery method before the COBOL calculation is performed.

---

## Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Website structure |
| CSS3 | Styling and responsive layout |
| JavaScript | Frontend interactions and API communication |
| Node.js | JavaScript runtime for the backend |
| Express.js | Web server and API handling |
| GNU COBOL | Order and delivery fee calculations |
| Git and GitHub | Version control and project hosting |
| GitHub Codespaces | Browser-based development environment |

---

## Automatic Codespaces Setup

This repository includes a development container configuration:

`.devcontainer/devcontainer.json`

It prepares the development environment when a new Codespace is created.

The configuration:

- Uses a Node.js development container.
- Installs GNU COBOL and its required packages.
- Installs project dependencies using `npm install`.
- Compiles the COBOL source program.
- Configures port `3000` for forwarding.

The setup is performed through the `postCreateCommand` configuration.

After the environment finishes building, users can launch the website using:

```bash
npm start
```

No manual COBOL compilation is needed when the automatic setup completes successfully.

---

## Run Locally

If you prefer to run the project on your own computer, you need:

- Node.js 18 or later.
- npm.
- GNU COBOL (`cobc`) and its runtime libraries.

### 1. Clone the repository

```bash
git clone https://github.com/qwertikaedi/kaedis-lush-patisserie.git
cd kaedis-lush-patisserie
```

### 2. Install dependencies

```bash
npm install
```

### 3. Install GNU COBOL

On Debian or Ubuntu:

```bash
sudo apt-get update
sudo apt-get install -y gnucobol
```

### 4. Compile the COBOL program

```bash
cobc -x -o cobol/order_processor cobol/order_processor.cbl
```

### 5. Start the server

```bash
npm start
```

### 6. Open the website

Visit:

[http://localhost:3000](http://localhost:3000)

To check whether the API is running, visit:

[http://localhost:3000/api/status](http://localhost:3000/api/status)

The server uses port `3000` by default and respects the `PORT` environment variable when provided.

---

## API Documentation

The application currently provides two main API endpoints.

### `GET /api/status`

Checks whether the Express backend is running.

Example URL:

```text
http://localhost:3000/api/status
```

Returns a JSON response indicating the API status.

### `POST /api/order`

Submits an order for backend validation and COBOL calculation.

**Example request:**

```json
{
  "items": [
    {
      "id": 1,
      "quantity": 2
    },
    {
      "id": 3,
      "quantity": 1
    }
  ],
  "delivery": "minecart"
}
```

**Supported delivery values:**

- `pickup`
- `minecart`
- `elytra`
- `ender`

The backend validates the product IDs, quantities, delivery method, and configured stock limits.

On success, the API returns the item details, subtotal, delivery fee, total, and currency.

**Response behavior:**

| Status code | Meaning |
|---|---|
| `200` | Order calculation completed successfully |
| `400` | Invalid order information |
| `500` | Internal server or COBOL calculator error |

---

## Project Structure

```text
kaedis-lush-patisserie/
│
├── .devcontainer/
│   └── devcontainer.json       # Automatic Codespaces setup
│
├── public/
│   ├── index.html              # Main storefront
│   ├── css/
│   │   └── style.css           # Website styling
│   ├── js/
│   │   └── app.js              # Frontend functionality
│   └── images/
│       ├── favicon.png
│       └── icons/              # Product and UI images/GIFs
│
├── server/
│   └── server.js               # Express server and API
│
├── cobol/
│   ├── order_processor.cbl     # COBOL calculation source
│   └── order_processor         # Compiled COBOL executable
│
├── package.json                # Project dependencies and scripts
├── package-lock.json           # Dependency lock file
├── .gitignore                  # Files excluded from Git
└── README.md                   # Project documentation
```

The compiled COBOL executable is environment-specific. It should be regenerated when setting up the project on a different operating system or architecture.

---

## Deployment

This project requires a **Node.js web service**, not static-only hosting.

The storefront depends on the Express backend for checkout, and the backend launches the compiled COBOL program to calculate order totals.

A deployment environment must support:

- Node.js and npm.
- GNU COBOL and its runtime libraries.
- Compilation of the COBOL source code.
- Execution of the compiled COBOL program.
- The hosting provider's assigned `PORT` environment variable.

For deployment, compile the COBOL program for the target environment, install the Node.js dependencies, and start the application using:

```bash
npm start
```

GitHub Pages alone cannot run the Express API or COBOL calculator.

### Codespaces Preview vs. Permanent Hosting

| Codespaces | Permanent Hosting |
|---|---|
| Intended for development and testing | Intended for continuous public access |
| Uses a forwarded port | Uses a deployed web service URL |
| Requires the Codespace to remain running | Runs independently of your personal Codespace |
| Suitable for project demonstrations | Suitable for a public website |

---

## Current Limitations

This project currently functions as a demonstration storefront and checkout calculator.

- Checkout calculates and displays an order summary only.
- No actual payment is collected.
- Orders are not saved to a database.
- Product and stock information are configured in the application rather than managed through an administration system.
- The Codespaces forwarded link is temporary and depends on the Codespace remaining active.

Before using this project for real commercial orders, it would need persistent order storage, proper order management, payment processing, and additional security measures.

---

## Credits

Created as a web development project to explore frontend development, backend API integration, and COBOL programming.

**Kaedi's Lush Patisserie** — A little bakery in a blocky world. 🌿

