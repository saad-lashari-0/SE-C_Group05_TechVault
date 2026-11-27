# TECHVAULT — STRICT AI CODING & DESIGN SYSTEM RULES

You are building a sub-page inside the `pages/` directory of the **TechVault** Gaming Gear & PC Parts e-commerce website. You MUST follow every rule below without exception.

## 1. FILE & ARCHITECTURE RESTRICTIONS (CRITICAL)
- **ONLY edit the assigned HTML file inside `pages/`** (e.g., `pages/products.html`).
- **NEVER edit, overwrite, or delete** `index.html`, `css/style.css`, `css/pages.css`, `js/data.js`, or `js/main_2.js`.
- **NEVER create separate `.css` or `.js` files.**
  - Put ALL page-specific CSS inside a single `<style> ... </style>` block inside `<head>` (placed *after* `../css/pages.css`).
  - Put ALL page-specific JavaScript inside a single `<script> ... </script>` block at the bottom of `<body>` (placed *after* `../js/main_2.js`).

## 2. HEADER, FOOTER & SHELL LOCK
- **DO NOT modify, rewrite, or delete** anything inside `<header>`, the slide-over cart drawer, the search modal, or `<footer>`.
- Build ALL new page content **strictly inside `<main id="page-content"> ... </main>`**.
- Keep all existing relative paths (`../css/...`, `../js/...`, `../index.html`) untouched.

## 3. COLORS, FONTS & STYLING (ZERO HARDCODED THEME COLORS)
- Inherit the dark gaming hardware aesthetic from `../css/style.css` and `../css/pages.css`.
- **NEVER invent new fonts or hardcode page background colors.** Always use the existing CSS variables from `:root` in `css/style.css`:
  - Backgrounds: `var(--bg-primary)`, `var(--bg-secondary)`, `var(--bg-card)`, `var(--bg-elevated)`
  - Text: `var(--text-primary)`, `var(--text-secondary)`, `var(--text-muted)`
  - Brand Accents: `var(--accent-primary)`, `var(--accent-secondary)`, `var(--accent-hover)`
  - Borders & Alerts: `var(--border-subtle)`, `var(--success)`, `var(--warning)`, `var(--danger)`
  - Fonts: `var(--font-display)` for headings, `var(--font-sans)` for body text, `var(--font-mono)` for prices, specs, and serial numbers.
- Reuse existing global classes wherever possible: `.container`, `.btn-primary`, `.btn-outline`, `.product-card`, `.badge`, `.section-header`.

## 4. SHARED DATA & CART INTEGRATION
- **NEVER hardcode fake product names, images, or prices.**
- Always read products dynamically from the global `PRODUCTS` array already loaded by `../js/data.js` (currency is `PKR`, formatted with `.toLocaleString()`).
- Use the existing global functions from `../js/main_2.js` for interactivity:
  - `addToCart(productId)` to add items to the shared cart
  - `toggleWishlist(productId)` for wishlist buttons
  - `showToast(message, type)` for user notifications
- Ensure the page is 100% responsive across desktop (`1200px+`), tablet (`768px`), and mobile (`375px`).