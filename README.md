# NEGAS

**Convenient. Affordable. Reliable.**

A storefront for crypto gas: SOL on Solana, ETH on Ethereum, Base, Optimism, Arbitrum and Robinhood Chain, POL on Polygon PoS, BNB on BNB Smart Chain, SUI on Sui, and USDC or USDT on any network.
Each coin is shown with its official logo. There are no fixed packages and no coin amounts on the site: every product shows a **minimum order (₱50 or more)**, and the customer enters how much they want to spend in pesos.
Customers pick a coin and click **Buy Now**. A modal then lets them pick Messenger or Discord to finish the order with the seller.
The site does not take payments or send crypto itself.

- **Frontend:** React + Vite + Tailwind CSS (`frontend/`)
- **Backend:** Django + Django REST Framework (`backend/`)
- **Database:** PostgreSQL (SQLite is used automatically until PostgreSQL is set up)
- **Admin:** Django admin at http://127.0.0.1:8000/admin/

## First-time setup (Windows)

You need Python 3.11+, Node.js 20+ and, optionally, PostgreSQL.

### 1. Backend

```bat
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
copy .env.example .env
```

Edit `backend\.env`:
- **To use PostgreSQL:** create a database called `negas_db` (for example in pgAdmin), then set `DB_PASSWORD` in `.env`.
- **To use SQLite for now:** delete the `DB_NAME=` line from `.env`.

Then:

```bat
python manage.py migrate
python manage.py seed_negas
python manage.py createsuperuser
python manage.py runserver
```

`seed_negas` adds the eleven networks (Solana, Ethereum, Base, Optimism, Arbitrum One, Robinhood Chain, Polygon PoS, BNB Smart Chain, Sui, and USDC and USDT on any network) and one product for each, with a ₱50 minimum order.

### 2. Frontend (in a second terminal)

```bat
cd frontend
npm install
npm run dev
```

Open http://localhost:5173. Vite forwards `/api` and `/media` requests to Django, so the backend must be running too.

## Putting it online

The website goes on Vercel and the Django backend and admin go on PythonAnywhere. See [DEPLOY.md](DEPLOY.md) for step-by-step instructions.

## Everyday use

| Task | Where |
|---|---|
| Change a minimum order (never below ₱50), publish or hide a coin | Admin → Products |
| Add or rename a network, pick its logo | Admin → Networks |
| Set Messenger/Discord links, announcement bar, About text | Admin → Site settings |
| Approve customer feedback | Admin → Feedback (new feedback stays hidden until you approve it) |
| Record an order arranged in chat | Admin → Orders → Add |

The admin home page shows a summary of products, orders, completed sales, ratings and feedback waiting for review.

## How Buy Now works

1. On a product page the customer enters how much they want to spend (at least the minimum, ₱50 or more). For USDC and USDT they also choose the network. Then they click **Buy Now**, and the "Choose Your Contact Platform" modal opens.
2. **Messenger:** opens your `m.me` link with the order details prefilled (`?text=`).
3. **Discord:** opens your invite or ticket link and shows your Discord instructions.
4. Both options also copy the order details to the clipboard, so the customer can paste them if prefill doesn't work.

Set the real links in **Admin → Site settings**. You don't need to change any code.

## API

| Method | Endpoint | Notes |
|---|---|---|
| GET | `/api/settings/` | Brand, announcement, contact links |
| GET | `/api/networks/` | Active networks |
| GET | `/api/products/` | Published products with their network and `min_price`. Filters: `?network=solana`, `?featured=1` |
| GET | `/api/products/<id>/` | One product |
| GET | `/api/feedback/` | Approved feedback (`?limit=3`) |
| GET | `/api/feedback/summary/` | `{ average, count }` |
| POST | `/api/feedback/` | Multipart form: `rating`, `comment`, plus optional `name`, `anonymous` (true/false) and `photo` (JPG/PNG/WEBP/GIF, up to 5 MB). Blank name shows as "Anonymous". Limited to 5 per hour per visitor, held for approval |

## Project structure

```
NEGAS/
├── backend/
│   ├── config/            settings, urls
│   ├── apps/
│   │   ├── networks/      blockchain networks, coin, logo
│   │   ├── products/      product listings, minimum order (+ public API)
│   │   ├── orders/        orders recorded by the seller
│   │   ├── feedback/      ratings, comments, moderation
│   │   └── settings/      brand + contact links, seed command, admin dashboard stats
│   └── templates/admin/   admin dashboard summary
└── frontend/src/
    ├── components/        Navbar, Footer, ProductCard, CoinLogo, BuyModal, FeedbackCard, …
    ├── pages/             Home, Marketplace, ProductDetails, Feedback, About, Contact
    ├── context/           site settings + Buy Now modal
    ├── services/          API calls, coin helpers
    ├── ../public/logos/   official coin and network logos (SVG)
    └── ../public/brand/   NEGAS logo, favicon, seller profile picture
design/                    original logo and profile picture files
```

Admin login uses Django's built-in authentication, so there's no separate `accounts` app.
