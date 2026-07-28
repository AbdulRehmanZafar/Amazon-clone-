# amazin. — Amazon-Style Ecommerce Clone (HTML, CSS, JS)

A static, fully client-side clone of an Amazon-style storefront, built with plain HTML, CSS, and vanilla JavaScript — no frameworks, no build tools, no backend.

Product photos are replaced with styled emoji/gradient placeholders instead of real Amazon product images, since those are proprietary.

## Features
- Auto-playing hero carousel with dots and arrow navigation
- 18 sample products across 4 categories (Electronics, Home & Kitchen, Fashion, Sports & Outdoors)
- Live search (filters by title/category as you type)
- Category filter chips
- Fully working shopping cart:
  - Slide-in cart drawer
  - Add to cart, increase/decrease quantity, remove item
  - Running subtotal
  - Cart persists across page reloads via `localStorage`
  - Demo checkout flow
- Responsive layout (mobile, tablet, desktop)

## Running it
No build step needed — just open `index.html` in your browser, or serve the folder with any static server:

```bash
npx serve .
```

## Project structure
```
index.html
script.js
styles/
  general.css
  header.css
  hero.css
  products.css
  cart.css
  footer.css
```

## Disclaimer
This is a fan-made practice/portfolio project for learning HTML, CSS, and JavaScript. It is not affiliated with, endorsed by, or connected to Amazon.com, Inc. in any way. No real products are sold and no real transactions occur.
