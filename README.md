# HAMID Luxury Storefront

This is the customer-facing React + Vite storefront for the supplied Hamid Shopping Server.

## Connects to your existing backend

Your server exposes public product endpoints:
- `GET /api/products` — active products, with `limit` and `sort` options
- `GET /api/products/:id` — one active product

This frontend uses `GET /api/products` and reads the existing fields:
`_id`, `name`, `description`, `price`, `category`, `brand`, `stock`, `image`.

Products created or updated in your existing admin panel are stored by the server in MongoDB. They appear here when the storefront loads or refreshes. No product data is hardcoded.

## Run it

1. Extract this ZIP.
2. Open a terminal inside the extracted `hamid-luxury-storefront` folder.
3. Run:

   ```bash
   npm install
   ```

4. Create a `.env` file in this folder and put:

   ```env
   VITE_API_URL=http://localhost:5000/api
   ```

5. Make sure your existing backend is running on port `5000`.
6. Run:

   ```bash
   npm run dev
   ```

7. Open the Vite URL shown in the terminal, normally `http://localhost:5173`.

## Important: backend CORS

Your server's `.env` uses `CLIENT_URL` to allow frontend origins. If your storefront runs at `http://localhost:5173`, set:

```env
CLIENT_URL=http://localhost:5173
```

If your admin panel also runs on another origin, include both comma-separated, for example:

```env
CLIENT_URL=http://localhost:5173,http://localhost:5174
```

Restart the backend after changing `CLIENT_URL`.

## Admin panel relationship

The storefront and admin panel must point to the same backend:
`http://localhost:5000/api`

The storefront only reads public active products. Admin login and product management remain in your existing admin panel and protected server routes.

## Current scope

The product catalogue, category filters, search, sorting, product quick view and local shopping bag are included. Checkout/payment/order creation is not included because the uploaded server does not expose checkout, order, payment, customer-authentication or shipping endpoints. The bag is currently in browser memory and clears on page refresh. Do not treat the checkout button as a working payment system.

## Product images

The backend's `image` field expects an HTTP/HTTPS image URL. This server does not upload image files. Add image URLs to products through the admin panel.
