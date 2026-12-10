# Kaedi's Lush Patisserie

A Minecraft-inspired bakery storefront built with HTML, CSS, and JavaScript. An Express server serves the website and validates checkout requests; GNU COBOL calculates the verified order totals.

## Features

- Responsive bakery storefront with product categories and a shopping cart.
- Delivery options with fees calculated by the backend.
- `POST /api/order` validates product quantities and stock before sending the calculation to COBOL.
- `GET /api/status` reports whether the API is running.

Checkout currently calculates and displays an order summary only. It does not collect payment or save orders to a database.

## Requirements

- Node.js 18 or later and npm.
- GNU COBOL (`cobc`) and its runtime libraries.

A prebuilt COBOL executable may be present, but it is platform-specific. Recompile it on your deployment machine if it is missing or built for a different operating system or architecture.

## Run locally

From the repository root:

```sh
npm install
cobc -x -o cobol/order_processor cobol/order_processor.cbl
npm start
```

Open [http://localhost:3000](http://localhost:3000). The server uses port `3000` by default and respects the `PORT` environment variable when provided.

Check the API at [http://localhost:3000/api/status](http://localhost:3000/api/status).

On Debian or Ubuntu, GNU COBOL is available through the package manager:

```sh
sudo apt-get update
sudo apt-get install -y gnucobol
```

If `cobc` is already installed, you can skip that system package step. Keep the compiled executable at `cobol/order_processor`; the Express server launches it from that path when an order is submitted.

## API

### `GET /api/status`

Returns a JSON status response.

### `POST /api/order`

Request JSON:

```json
{
  "items": [
    { "id": 1, "quantity": 2 },
    { "id": 3, "quantity": 1 }
  ],
  "delivery": "minecart"
}
```

Supported delivery values are `pickup`, `minecart`, `elytra`, and `ender`. The API validates product IDs, quantities, delivery method, and the configured stock limits. On success, it returns the item details, subtotal, delivery fee, total, and currency. Invalid orders receive a `400` response; failures running the COBOL calculator receive a `500` response.

## Project layout

```text
public/                  Storefront HTML, CSS, JavaScript, and images
server/server.js         Express server and order API
cobol/order_processor.cbl
                         COBOL order and delivery calculation source
cobol/order_processor    Compiled COBOL executable used by the server
```

## Deployment

Deploy this as a Node.js web service, not as a static-only site: the storefront uses the Express API for checkout. The deployment environment must support the COBOL executable and its runtime libraries. Compile the COBOL program during deployment for the target environment, start the service with `npm start`, and configure the host to provide its assigned port through `PORT`.

This project is currently a demo checkout calculator. Add persistent order storage and a payment provider before using it to accept real orders.
