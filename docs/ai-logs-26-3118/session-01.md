# Antigravity AI Session Transcript — Session 01

- **Conversation ID:** `23021385-6932-45fb-9501-dfdc9a1527d7`
- **Student / Roll Tag:** `26i-3118`
- **Workspace Directory:** `C:\Users\Nadeem Iqbal\Downloads\TechVault-Website\TechVault-Website`
- **CLI Local Log Source:** `C:\Users\Nadeem Iqbal\.gemini\antigravity-cli\brain\23021385-6932-45fb-9501-dfdc9a1527d7\.system_generated\logs\transcript_full.jsonl`
- **Export Date:** 2026-11-30
- **Total Interaction Steps:** 75

---

## User Prompt #1 [Step 0 | 2026-11-30T11:09:27Z]

``````markdown
<USER_REQUEST>
Read @DESIGN_SYSTEM.md, @css/style.css, @css/pages.css, @js/data.js, and @js/main.js completely before writing any code. These contain our mandatory project rules, color/font CSS variables, product catalog (PRODUCTS), and shared cart/navbar functions (addToCart, toggleWishlist, showToast).

Now build all 3 of my assigned pages one by one:

@pages/components.html — Build a complete, interactive, responsive strictly inside <main> ... </main>.

@pages/product-detail.html — Build a complete, interactive, responsive strictly inside <main> ... </main>.

@pages/compare.html — Build a complete, interactive, responsive strictly inside <main> ... </main>.

For EVERY ONE of these 3 files, follow every rule in @DESIGN_SYSTEM.md strictly:

Do NOT modify, delete, or rewrite the <header>, navbar, slide-over cart drawer, search modal, <footer>, or any shared CSS/JS files (style.css, pages.css, data.js, main.js).

Update only the <title> and <meta name="description"> in <head> to match each specific page.

Put ALL page-specific CSS inside a single <style> block in <head> (after ../css/pages.css) and ALL page-specific JS inside a single <script> block at the bottom of <body> (after ../js/main.js).

Use ONLY our existing :root CSS variables for all colors and fonts—never invent new fonts or hardcode page background colors.

Load real products dynamically from PRODUCTS in data.js (prices in PKR) and wire up working addToCart() buttons. give these instructions to the prompt asw
# ANTIGRAVITY AI — TECHVAULT THREE-PAGE DEVELOPMENT TASK

I am working on a university IICT assignment. I need you to build three complete, interactive and responsive pages for my existing TechVault PC hardware e-commerce website.

The pages must integrate seamlessly with the existing website. They must not look like separate websites or independent templates.

## PART 1 — MANDATORY PROJECT INSPECTION

Before writing any code, read the following files completely:

- `@DESIGN_SYSTEM.md`
- `@css/style.css`
- `@css/pages.css`
- `@js/data.js`
- `@js/main.js`

These files contain the mandatory project rules, CSS variables, fonts, product catalog (`PRODUCTS`), and shared cart/navbar functionality.

Understand the existing HTML structure, product object structure, JavaScript functions, localStorage implementation, navigation and reusable CSS classes.

Do not start implementation until you understand the existing project.

# PART 2 — STRICT PROJECT RULES

For EVERY ONE of the three assigned HTML files, follow every rule in `DESIGN_SYSTEM.md`.

### A. Files you are allowed to modify

You may create or modify ONLY these three HTML files:

1. `pages/components.html`
2. `pages/product-detail.html`
3. `pages/compare.html`

`components.html` does not currently exist, so create it.

The other two files already exist. Build upon their existing structure.

**DO NOT modify, delete, overwrite or rewrite:**

- `index.html`
- `css/style.css`
- `css/pages.css`
- `js/data.js`
- `js/main.js`
- Any other existing HTML, CSS or JavaScript files.

Do not create additional CSS or JavaScript files.

### B. Preserve the existing website structure

For all three pages:

- Do not modify the existing `<header>`.
- Do not modify the navbar.
- Do not modify the announcement bar.
- Do not modify the slide-over cart drawer.
- Do not modify the search modal.
- Do not modify the `<footer>`.
- Do not rewrite existing shared scripts or stylesheets.
- Preserve all existing relative paths.

Build ALL new page content strictly inside:

`<main id="page-content"> ... </main>`

Only update the following elements outside the main content:

- `<title>` inside `<head>`.
- `<meta name="description">` inside `<head>`.
- One page-specific `<style>` block inside `<head>`.
- One page-specific `<script>` block at the bottom of `<body>`.

Do not modify any other parts of the existing page shell.

### C. Page-specific CSS

Put ALL page-specific CSS inside ONE `<style>` block in `<head>`.

It must appear after:

`../css/pages.css`

Do not create separate CSS files.

Use ONLY existing `:root` CSS variables for all colors and fonts.

Never:

- Invent new fonts.
- Hardcode page background colors.
- Introduce a separate color system.
- Override the global website design unnecessarily.

Reuse existing classes wherever possible, including:

- `.container`
- `.btn-primary`
- `.btn-outline`
- `.product-card`
- `.badge`
- `.section-header`

### D. Page-specific JavaScript

Put ALL page-specific JavaScript inside ONE `<script>` block at the bottom of `<body>`.

It must appear after the existing shared scripts:

- `../js/data.js`
- `../js/main.js`

Do not create additional JavaScript files.

Use the actual `main.js` file. Do not reference the nonexistent `main_2.js`.

### E. Product data and shared functionality

Load real products dynamically from the existing global `PRODUCTS` array.

Do not hardcode fake product names, images or prices.

All prices must be displayed in PKR and formatted appropriately using `.toLocaleString()`.

Reuse existing shared functions:

- `addToCart(productId)`
- `showToast(message, type)`
- `toggleWishlist(productId)`, ONLY if it actually exists and is accessible in the project.

Verify the actual function definitions and availability in `main.js` before using them.

Never modify `main.js` to add missing functions.

Do not create a separate cart system. All Add to Cart buttons must integrate with the existing shared cart.

If an expected shared function does not exist, do not call it blindly. Use an appropriate page-local implementation only where it can safely integrate with the existing project.

### F. Product catalog restrictions

The existing `PRODUCTS` array is the authoritative source of product information.

Do not modify `data.js` to add products.

Do not fabricate products or present invented specifications, prices, images or ratings as real catalog information.

If a requested category has no products in `PRODUCTS`, still display the category filter and a useful empty-state message rather than inventing catalog entries.

---

# PART 3 — THE THREE ASSIGNED PAGES

## PAGE 1: PC COMPONENTS CATALOG

**File:** `pages/components.html`

Create a complete PC components catalog for a gaming-focused PC hardware store.

### 1. Product categories

Include these four categories:

- Graphics Cards (GPUs)
- Processors (CPUs)
- Motherboards
- RAM

Load available products dynamically from `PRODUCTS`.

Products must be categorized using the actual data structure.

### 2. Product grid

Desktop layout must display exactly four products per row when sufficient products are available.

Adapt the grid for tablets and mobile devices.

Each product card should display:

- Product image.
- Product name.
- Brand.
- Category.
- Price in PKR.
- Rating and review count where available.
- Add to Cart button.
- Wishlist button where supported.
- View Details button.

The View Details button must open:

`product-detail.html?id=PRODUCT_ID`

Pass the actual product ID dynamically.

### 3. Price-range slider

Create a functional JavaScript price-range filter.

Requirements:

- Minimum and maximum price selection.
- Display selected price range.
- Update products immediately.
- Reset price range option.
- Combine correctly with other filters.

### 4. Brand checkboxes

Generate relevant brand checkboxes from available products.

Allow multiple brand selections.

Selecting and deselecting brands must update the product grid immediately.

Do not display irrelevant brands.

### 5. Sorting dropdown

Include:

- Default Sorting.
- Price: Low to High.
- Price: High to Low.
- Rating: Highest First.
- Rating: Lowest First.

Sorting must work with the other active filters.

### 6. Additional features

Include:

- Search by product name or brand.
- Category filtering.
- Product count.
- Clear All Filters.
- Empty search results message.

All filters must work together without refreshing the page.

### 7. Filtering layout

Use a sidebar for filters on desktop.

On mobile, make the sidebar collapsible through a clearly visible filter button.

---

## PAGE 2: PRODUCT DETAILS & SPECIFICATION SHEET

**File:** `pages/product-detail.html`

Create a dynamic product details page.

### 1. Dynamic product loader

Load the selected product using this priority:

1. URL parameter.
2. localStorage fallback.

Example:

`product-detail.html?id=1`

Use the actual product ID to retrieve the product from `PRODUCTS`.

Never hardcode a particular product into the page.

If no valid product is found, show a useful error message and a button to return to the components catalog.

### 2. Product information

Display:

- Product name.
- Brand.
- Category.
- Price in PKR.
- Rating.
- Review count.
- Availability.
- Product description.

Include Add to Cart and Wishlist options where supported.

### 3. Interactive image gallery

Include:

- Main product image.
- Thumbnail images where available.
- Clickable thumbnails.
- Main image switching.
- Responsive image sizing.
- Image fallback for unavailable images.

Use the actual product image information.

### 4. Technical specifications

Generate a dynamic specification table based on the selected product category.

For GPUs, display relevant fields such as:

- GPU architecture.
- VRAM.
- Memory type.
- Memory bus.
- Core clock.
- Boost clock.
- TDP.
- Interface.

For CPUs:

- Socket.
- Cores.
- Threads.
- Base clock.
- Boost clock.
- Cache.
- TDP.

For motherboards:

- Socket.
- Chipset.
- Form factor.
- RAM type.
- RAM slots.
- Maximum RAM capacity.
- Expansion slots.
- Connectivity.

For RAM:

- Memory type.
- Capacity.
- Speed.
- Latency.
- Number of modules.
- Voltage.

Only display specifications supported by the actual product data.

If information is unavailable, display an appropriate unavailable indicator instead of inventing technical values.

### 5. Customer reviews

Include a properly designed review section.

Display actual review data if available.

If no review data exists, clearly label any illustrative sample reviews as demo content.

Include:

- Customer name.
- Star rating.
- Review date.
- Review title.
- Review comment.
- Average rating.
- Total reviews.
- Rating distribution where supported.

### 6. Cart and wishlist integration

Connect Add to Cart to the existing:

`addToCart(productId)`

Use the actual product ID.

Use the existing toast notification functionality.

Do not create another cart implementation.

Verify the existence of `toggleWishlist()` before using it.

### 7. Additional elements

Include:

- Breadcrumb navigation.
- Back to Components button.
- Related products from `PRODUCTS`.
- Responsive layout.
- Proper empty and error states.

---

## PAGE 3: HARDWARE COMPARISON TOOL

**File:** `pages/compare.html`

Create an interactive hardware comparison tool that allows users to compare up to THREE PC components side by side.

### 1. Product selection

Provide BOTH selection methods.

**Method A: Searchable dropdowns**

- Three searchable product dropdowns.
- Search by product name or brand.
- Load options from `PRODUCTS`.
- Prevent duplicate selections.
- Allow products to be removed or replaced.

**Method B: Product cards**

Display selectable product cards with:

- Image.
- Product name.
- Brand.
- Category.
- Price.
- Add to Compare button.

Both methods must update the same comparison selection.

### 2. Comparison table

Once products are selected, generate a side-by-side comparison table.

Include:

- Product image.
- Product name.
- Brand.
- Category.
- Price.
- Rating.
- Technical specifications.
- Availability.

All information must come from the selected product objects.

### 3. Specification comparisons

Compare relevant specifications according to the product category.

Examples:

- GPU versus GPU.
- CPU versus CPU.
- Motherboard versus motherboard.
- RAM versus RAM.

Do not compare unrelated technical specifications.

If products from different categories are selected, handle the situation appropriately rather than presenting misleading comparisons.

### 4. Difference highlighting

This is an important requirement.

The comparison table must:

- Highlight specifications that differ.
- Identify better specifications when a meaningful comparison is possible.
- Use visual indicators, labels or arrows.
- Make identical specifications easy to identify.

Do not automatically assume that higher numerical values are always better.

For example, lower power consumption can be preferable.

If the available specifications cannot establish which product is better, highlight the difference without making unsupported performance claims.

### 5. Additional features

Include:

- Remove Product button.
- Clear All button.
- Add another product option.
- Empty comparison state.
- Maximum three products.
- Responsive comparison layout.

On mobile, the comparison table must remain usable through horizontal scrolling or another appropriate responsive layout.

---

# PART 4 — DESIGN AND RESPONSIVENESS

The overall design inspiration is a gaming-focused PC hardware store.

Follow the existing project's CSS variables, fonts, components and design rules.

Do not introduce an independent design system.

All three pages must be fully responsive.

Test at these approximate viewport sizes:

- Desktop: 1440px.
- Laptop: 1024px.
- Tablet: 768px.
- Mobile: 390px.
- Small mobile: 320px.

Ensure:

- No horizontal overflow except intentionally scrollable comparison tables.
- No overlapping text or buttons.
- Proper product image scaling.
- Touch-friendly mobile buttons.
- Collapsible filters.
- Readable specifications.
- Consistent spacing and typography.

---

# PART 5 — TESTING AND VERIFICATION

After implementing the three pages, test every feature.

### Components catalog

- Products load from `PRODUCTS`.
- Four-column desktop grid works.
- Price slider works.
- Brand checkboxes work.
- Sorting works.
- Search works.
- Category filtering works.
- Combined filters work.
- Clear All Filters works.
- Product Details navigation passes the correct ID.
- Add to Cart works.

### Product details

- URL parameter loading works.
- localStorage fallback works.
- Invalid product handling works.
- Product information is dynamic.
- Image gallery works.
- Specifications are category-specific.
- Reviews display correctly.
- Add to Cart uses the shared cart.
- Wishlist does not call nonexistent functions.

### Comparison

- Both selection methods work.
- Duplicate products are prevented.
- Maximum of three products is enforced.
- Products can be removed.
- Clear All works.
- Comparison table updates dynamically.
- Specification differences are highlighted.
- Better-specification indicators are sensible.
- Mobile comparison remains usable.

### Final technical checks

- No JavaScript console errors.
- No broken images.
- No broken relative links.
- No missing CSS or JS resources.
- No changes to protected shared files.
- No changes outside the three assigned HTML files.
- No broken navbar, cart drawer, search modal or footer.

# PART 6 — IMPLEMENTATION ORDER

Build the pages in this exact order:

1. `components.html`
2. `product-detail.html`
3. `compare.html`

After each page, verify its functionality before proceeding to the next.

Finally, test all three pages together to ensure their navigation and product-selection workflows are connected.

# FINAL INSTRUCTION

This is an existing website, not a request to generate a new project.

Preserve the existing website shell and shared functionality.

Make the three pages complete, professional, interactive and responsive.

Do not stop after creating the visual HTML layout. Implement and test the actual functionality.

When finished, provide a report containing:

1. Files created.
2. Files modified.
3. Features implemented.
4. How the three pages connect.
5. Tests performed.
6. Any remaining limitations.

**Remember: Only the three assigned HTML files may be changed. All shared project files must remain untouched.**
C:\Users\Nadeem Iqbal\Downloads\TechVault-Website\TechVault-Website
</USER_REQUEST>
<ADDITIONAL_METADATA>
The current local time is: 2026-11-30T16:09:27+05:00.
</ADDITIONAL_METADATA>
<USER_SETTINGS_CHANGE>
The user changed setting `Model Selection` from None to Gemini 4 Hydrogen (High). No need to comment on this change if the user doesn't ask about it. If reporting what model you are, please use a human readable name instead of the exact string.
</USER_SETTINGS_CHANGE>
``````

---

### Assistant Turn [Step 1 | 2026-11-30T11:09:27Z]

**Tool Calls:**
- `run_command`: `{"CommandLine":"Get-ChildItem -Recurse -File \"C:\\Users\\Nadeem Iqbal\\Downloads\\TechVault-Website\\TechVault-Website\" | Select-Object FullName, Length","WaitMsBeforeAsync":5000,"toolSummary":"List project files"}`
- `read_file`: `{"Path":"C:\\Users\\Nadeem Iqbal\\Downloads\\TechVault-Website\\TechVault-Website\\DESIGN_SYSTEM.md"}`
- `read_file`: `{"Path":"C:\\Users\\Nadeem Iqbal\\Downloads\\TechVault-Website\\TechVault-Website\\css\\style.css"}`
- `read_file`: `{"Path":"C:\\Users\\Nadeem Iqbal\\Downloads\\TechVault-Website\\TechVault-Website\\css\\pages.css"}`
- `read_file`: `{"Path":"C:\\Users\\Nadeem Iqbal\\Downloads\\TechVault-Website\\TechVault-Website\\js\\data.js"}`
- `read_file`: `{"Path":"C:\\Users\\Nadeem Iqbal\\Downloads\\TechVault-Website\\TechVault-Website\\js\\main.js"}`

<details><summary>Step 2 (GENERIC) Details</summary>

``````
Created At: 2026-11-30T16:09:31+05:00
Completed At: 2026-11-30T16:09:41+05:00
Created At: 2026-11-30T16:09:31+05:00
Completed At: 2026-11-30T16:09:41+05:00
Command exited with code 0.

Command output:

FullName                                                                                                       Length
--------                                                                                                       ------
C:\Users\Nadeem Iqbal\Downloads\TechVault-Website\TechVault-Website\DESIGN_SYSTEM.md                             2735
C:\Users\Nadeem Iqbal\Downloads\TechVault-Website\TechVault-Website\index.html                                  47441
C:\Users\Nadeem Iqbal\Downloads\TechVault-Website\TechVault-Website\README.md                                    5918
C:\Users\Nadeem Iqbal\Downloads\TechVault-Website\TechVault-Website\assets\images\logo-light.png                 9675
C:\Users\Nadeem Iqbal\Downloads\TechVault-Website\TechVault-Website\assets\images\logo.original.png             16185
C:\Users\Nadeem Iqbal\Downloads\TechVault-Website\TechVault-Website\assets\images\logo.png                      10004
C:\Users\Nadeem Iqbal\Downloads\TechVault-Website\TechVault-Website\css\pages.css                               41485
C:\Users\Nadeem Iqbal\Downloads\TechVault-Website\TechVault-Website\css\style.css                               31123
C:\Users\Nadeem Iqbal\Downloads\TechVault-Website\TechVault-Website\docs\ai-logs\26i-3147\session-01.md        322768
C:\Users\Nadeem Iqbal\Downloads\TechVault-Website\TechVault-Website\docs\ai-logs\26i-3147\session-01.raw.jsonl 638547
C:\Users\Nadeem Iqbal\Downloads\TechVault-Website\TechVault-Website\js\data.js                                  20403
C:\Users\Nadeem Iqbal\Downloads\TechVault-Website\TechVault-Website\js\main.js                                  66242
C:\Users\Nadeem Iqbal\Downloads\TechVault-Website\TechVault-Website\pages\about.html                            19910
C:\Users\Nadeem Iqbal\Downloads\TechVault-Website\TechVault-Website\pages\account.html                          10450
C:\Users\Nadeem Iqbal\Downloads\TechVault-Website\TechVault-Website\pages\builds.html                           10450
C:\Users\Nadeem Iqbal\Downloads\TechVault-Website\TechVault-Website\pages\cart.html                             10450
C:\Users\Nadeem Iqbal\Downloads\TechVault-Website\TechVault-Website\pages\checkout.html                         10450
C:\Users\Nadeem Iqbal\Downloads\TechVault-Website\TechVault-Website\pages\compare.html                          10450
C:\Users\Nadeem Iqbal\Downloads\TechVault-Website\TechVault-Website\pages\contact.html                          26023
C:\Users\Nadeem Iqbal\Downloads\TechVault-Website\TechVault-Website\pages\deals.html                            10450
C:\Users\Nadeem Iqbal\Downloads\TechVault-Website\TechVault-Website\pages\faq.html                              10450
C:\Users\Nadeem Iqbal\Downloads\TechVault-Website\TechVault-Website\pages\gpus.html                             10142
C:\Users\Nadeem Iqbal\Downloads\TechVault-Website\TechVault-Website\pages\login.html                             4658
C:\Users\Nadeem Iqbal\Downloads\TechVault-Website\TechVault-Website\pages\monitors.html                          4047
C:\Users\Nadeem Iqbal\Downloads\TechVault-Website\TechVault-Website\pages\orders.html                           10450
C:\Users\Nadeem Iqbal\Downloads\TechVault-Website\TechVault-Website\pages\pc-builder.html                        4077
C:\Users\Nadeem Iqbal\Downloads\TechVault-Website\TechVault-Website\pages\peripherals.html                       4058
C:\Users\Nadeem Iqbal\Downloads\TechVault-Website\TechVault-Website\pages\processors.html                        4041
C:\Users\Nadeem Iqbal\Downloads\TechVault-Website\TechVault-Website\pages\product-detail.html                   10450
C:\Users\Nadeem Iqbal\Downloads\TechVault-Website\TechVault-Website\pages\products.html                         10450
C:\Users\Nadeem Iqbal\Downloads\TechVault-Website\TechVault-Website\pages\warranty.html                         10450
C:\Users\Nadeem Iqbal\Downloads\TechVault-Website\TechVault-Website\pages\wishlist.html                         10450



``````
</details>

<details><summary>Step 3 (GENERIC) Details</summary>

``````
Created At: 2026-11-30T16:09:31+05:00
Completed At: 2026-11-30T16:09:41+05:00
Created At: 2026-11-30T16:09:31+05:00
Completed At: 2026-11-30T16:09:41+05:00
Showing lines 1-34 of 34
1: # TECHVAULT — STRICT AI CODING & DESIGN SYSTEM RULES
2: 
3: You are building a sub-page inside the `pages/` directory of the **TechVault** Gaming Gear & PC Parts e-commerce website. You MUST follow every rule below without exception.
4: 
5: ## 1. FILE & ARCHITECTURE RESTRICTIONS (CRITICAL)
6: - **ONLY edit the assigned HTML file inside `pages/`** (e.g., `pages/products.html`).
7: - **NEVER edit, overwrite, or delete** `index.html`, `css/style.css`, `css/pages.css`, `js/data.js`, or `js/main_2.js`.
8: - **NEVER create separate `.css` or `.js` files.**
9:   - Put ALL page-specific CSS inside a single `<style> ... </style>` block inside `<head>` (placed *after* `../css/pages.css`).
10:   - Put ALL page-specific JavaScript inside a single `<script> ... </script>` block at the bottom of `<body>` (placed *after* `../js/main_2.js`).
11: 
12: ## 2. HEADER, FOOTER & SHELL LOCK
13: - **DO NOT modify, rewrite, or delete** anything inside `<header>`, the slide-over cart drawer, the search modal, or `<footer>`.
14: - Build ALL new page content **strictly inside `<main id="page-content"> ... </main>`**.
15: - Keep all existing relative paths (`../css/...`, `../js/...`, `../index.html`) untouched.
16: 
17: ## 3. COLORS, FONTS & STYLING (ZERO HARDCODED THEME COLORS)
18: - Inherit the dark gaming hardware aesthetic from `../css/style.css` and `../css/pages.css`.
19: - **NEVER invent new fonts or hardcode page background colors.** Always use the existing CSS variables from `:root` in `css/style.css`:
20:   - Backgrounds: `var(--bg-primary)`, `var(--bg-secondary)`, `var(--bg-card)`, `var(--bg-elevated)`
21:   - Text: `var(--text-primary)`, `var(--text-secondary)`, `var(--text-muted)`
22:   - Brand Accents: `var(--accent-primary)`, `var(--accent-secondary)`, `var(--accent-hover)`
23:   - Borders & Alerts: `var(--border-subtle)`, `var(--success)`, `var(--warning)`, `var(--danger)`
24:   - Fonts: `var(--font-display)` for headings, `var(--font-sans)` for body text, `var(--font-mono)` for prices, specs, and serial numbers.
25: - Reuse existing global classes wherever possible: `.container`, `.btn-primary`, `.btn-outline`, `.product-card`, `.badge`, `.section-header`.
26: 
27: ## 4. SHARED DATA & CART INTEGRATION
28: - **NEVER hardcode fake product names, images, or prices.**
29: - Always read products dynamically from the global `PRODUCTS` array already loaded by `../js/data.js` (currency is `PKR`, formatted with `.toLocaleString()`).
30: - Use the existing global functions from `../js/main_2.js` for interactivity:
31:   - `addToCart(productId)` to add items to the shared cart
32:   - `toggleWishlist(productId)` for wishlist buttons
33:   - `showToast(message, type)` for user notifications
34: - Ensure the page is 100% responsive across desktop (`1200px+`), tablet (`768px`), and mobile (`375px`).
(no newline at end of file)
``````
</details>

<details><summary>Step 4 (GENERIC) Details</summary>

``````
Created At: 2026-11-30T16:09:31+05:00
Completed At: 2026-11-30T16:09:41+05:00
Created At: 2026-11-30T16:09:31+05:00
Completed At: 2026-11-30T16:09:41+05:00
Showing lines 1-800 of 1423
1: /* ==============================================================================
2:    TechVault - Gaming Gear & PC Parts E-Commerce Platform
3:    css/style.css - Global Master Stylesheet & Design System
4:    ==============================================================================
5:    Theme: Minimalist Light Shopify Aesthetic
6:    Author: Member 1 (Frontend Lead)
7:    Universally reusable across all 15 project pages.
8:    ============================================================================== */
9: 
10: /* -------------------------------------------------------------------------- */
11: /* 1. GOOGLE FONTS IMPORT                                                     */
12: /* -------------------------------------------------------------------------- */
13: @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap');
14: 
15: /* -------------------------------------------------------------------------- */
16: /* 2. DESIGN TOKENS & CSS CUSTOM PROPERTIES                                   */
17: /* -------------------------------------------------------------------------- */
18: :root {
19:   /* Brand Identity & Primary Accents (Refined Cobalt/Indigo) */
20:   --primary-color: #2563EB;
21:   --primary-hover: #1D4ED8;
22:   --primary-active: #1E40AF;
23:   --primary-subtle: #EFF6FF;
24:   --primary-border: #BFDBFE;
25: 
26:   /* Surfaces & Backgrounds (Crisp White & Minimalist Cool Grays) */
27:   --bg-primary: #FFFFFF;
28:   --bg-secondary: #F8FAFC;
29:   --bg-tertiary: #F1F5F9;
30:   --bg-subtle: #F9FAFB;
31:   --bg-surface: #FFFFFF;
32: 
33:   /* Borders & Dividers */
34:   --border-light: #E2E8F0;
35:   --border-medium: #CBD5E1;
36:   --border-dark: #94A3B8;
37: 
38:   /* Typography Colors (Slate Hierarchy) */
39:   --text-primary: #0F172A;   /* Deep Slate Charcoal */
40:   --text-secondary: #334155; /* Slate Body */
41:   --text-muted: #64748B;     /* Muted Slate Subtext */
42:   --text-light: #94A3B8;     /* Inactive / Placeholder */
43:   --text-white: #FFFFFF;
44: 
45:   /* Semantic Feedback Colors */
46:   --color-success: #10B981;
47:   --color-success-bg: #ECFDF5;
48:   --color-success-border: #A7F3D0;
49:   --color-warning: #F59E0B;
50:   --color-warning-bg: #FFFBEB;
51:   --color-danger: #EF4444;
52:   --color-danger-bg: #FEF2F2;
53:   --color-danger-border: #FECACA;
54: 
55:   /* Typography Stacks */
56:   --font-heading: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
57:   --font-body: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
58: 
59:   /* Elevation & Shadows (Gentle, modern card elevation) */
60:   --shadow-xs: 0 1px 2px 0 rgba(15, 23, 42, 0.05);
61:   --shadow-sm: 0 1px 3px 0 rgba(15, 23, 42, 0.08), 0 1px 2px -1px rgba(15, 23, 42, 0.05);
62:   --shadow-md: 0 4px 6px -1px rgba(15, 23, 42, 0.07), 0 2px 4px -2px rgba(15, 23, 42, 0.05);
63:   --shadow-lg: 0 10px 15px -3px rgba(15, 23, 42, 0.08), 0 4px 6px -4px rgba(15, 23, 42, 0.04);
64:   --shadow-xl: 0 20px 25px -5px rgba(15, 23, 42, 0.08), 0 8px 10px -6px rgba(15, 23, 42, 0.04);
65:   --shadow-drawer: -8px 0 24px rgba(15, 23, 42, 0.12);
66: 
67:   /* Border Radii */
68:   --radius-xs: 4px;
69:   --radius-sm: 6px;
70:   --radius-md: 10px;
71:   --radius-lg: 14px;
72:   --radius-xl: 20px;
73:   --radius-full: 9999px;
74: 
75:   /* Transitions */
76:   --transition-fast: 150ms cubic-bezier(0.4, 0, 0.2, 1);
77:   --transition-normal: 250ms cubic-bezier(0.4, 0, 0.2, 1);
78:   --transition-slow: 350ms cubic-bezier(0.4, 0, 0.2, 1);
79: 
80:   /* Layout Constants */
81:   --container-max: 1240px;
82:   --header-height: 72px;
83:   --announcement-height: 38px;
84: }
85: 
86: /* -------------------------------------------------------------------------- */
87: /* 3. MODERN CSS RESET & BASE STYLES                                          */
88: /* -------------------------------------------------------------------------- */
89: *, *::before, *::after {
90:   box-sizing: border-box;
91:   margin: 0;
92:   padding: 0;
93: }
94: 
95: html {
96:   font-size: 16px;
97:   scroll-behavior: smooth;
98:   -webkit-font-smoothing: antialiased;
99:   -moz-osx-font-smoothing: grayscale;
100: }
101: 
102: body {
103:   font-family: var(--font-body);
104:   background-color: var(--bg-primary);
105:   color: var(--text-secondary);
106:   line-height: 1.6;
107:   overflow-x: hidden;
108:   min-height: 100vh;
109:   display: flex;
110:   flex-direction: column;
111: }
112: 
113: img, svg, video {
114:   display: block;
115:   max-width: 100%;
116:   height: auto;
117: }
118: 
119: a {
120:   color: inherit;
121:   text-decoration: none;
122:   transition: color var(--transition-fast);
123: }
124: 
125: button, input, select, textarea {
126:   font-family: inherit;
127:   font-size: inherit;
128:   color: inherit;
129:   border: none;
130:   background: none;
131:   outline: none;
132: }
133: 
134: button {
135:   cursor: pointer;
136: }
137: 
138: ul, ol {
139:   list-style: none;
140: }
141: 
142: /* -------------------------------------------------------------------------- */
143: /* 4. TYPOGRAPHY HIERARCHY                                                    */
144: /* -------------------------------------------------------------------------- */
145: h1, h2, h3, h4, h5, h6 {
146:   font-family: var(--font-heading);
147:   color: var(--text-primary);
148:   font-weight: 700;
149:   line-height: 1.25;
150:   letter-spacing: -0.02em;
151: }
152: 
153: h1 { font-size: 2.75rem; }
154: h2 { font-size: 2rem; }
155: h3 { font-size: 1.45rem; }
156: h4 { font-size: 1.15rem; }
157: h5 { font-size: 1rem; }
158: h6 { font-size: 0.875rem; }
159: 
160: p {
161:   color: var(--text-secondary);
162:   font-size: 0.975rem;
163: }
164: 
165: .text-muted {
166:   color: var(--text-muted);
167: }
168: 
169: .text-accent {
170:   color: var(--primary-color);
171: }
172: 
173: /* -------------------------------------------------------------------------- */
174: /* 5. REUSABLE CONTAINER & GRID SYSTEM                                        */
175: /* -------------------------------------------------------------------------- */
176: .container {
177:   width: 100%;
178:   max-width: var(--container-max);
179:   margin-left: auto;
180:   margin-right: auto;
181:   padding-left: 1.5rem;
182:   padding-right: 1.5rem;
183: }
184: 
185: .section {
186:   padding-top: 5rem;
187:   padding-bottom: 5rem;
188: }
189: 
190: .section-alt {
191:   background-color: var(--bg-secondary);
192:   border-top: 1px solid var(--border-light);
193:   border-bottom: 1px solid var(--border-light);
194: }
195: 
196: .section-header {
197:   text-align: center;
198:   max-width: 680px;
199:   margin: 0 auto 3.5rem auto;
200: }
201: 
202: .section-tag {
203:   display: inline-flex;
204:   align-items: center;
205:   gap: 0.4rem;
206:   background-color: var(--primary-subtle);
207:   color: var(--primary-color);
208:   font-size: 0.8rem;
209:   font-weight: 600;
210:   text-transform: uppercase;
211:   letter-spacing: 0.06em;
212:   padding: 0.35rem 0.85rem;
213:   border-radius: var(--radius-full);
214:   margin-bottom: 0.85rem;
215:   border: 1px solid var(--primary-border);
216: }
217: 
218: .section-title {
219:   margin-bottom: 0.85rem;
220: }
221: 
222: .section-subtitle {
223:   color: var(--text-muted);
224:   font-size: 1.05rem;
225: }
226: 
227: /* -------------------------------------------------------------------------- */
228: /* 6. BUTTONS & INTERACTIVE ELEMENTS                                          */
229: /* -------------------------------------------------------------------------- */
230: .btn {
231:   display: inline-flex;
232:   align-items: center;
233:   justify-content: center;
234:   gap: 0.5rem;
235:   font-weight: 600;
236:   font-size: 0.925rem;
237:   padding: 0.75rem 1.4rem;
238:   border-radius: var(--radius-md);
239:   transition: all var(--transition-normal);
240:   text-align: center;
241:   white-space: nowrap;
242: }
243: 
244: .btn:active {
245:   transform: translateY(1px);
246: }
247: 
248: .btn-primary {
249:   background-color: var(--primary-color);
250:   color: var(--text-white);
251:   box-shadow: 0 2px 4px rgba(37, 99, 235, 0.2);
252: }
253: 
254: .btn-primary:hover {
255:   background-color: var(--primary-hover);
256:   color: var(--text-white);
257:   box-shadow: 0 4px 8px rgba(37, 99, 235, 0.3);
258: }
259: 
260: .btn-secondary {
261:   background-color: var(--bg-secondary);
262:   color: var(--text-primary);
263:   border: 1px solid var(--border-light);
264: }
265: 
266: .btn-secondary:hover {
267:   background-color: var(--bg-tertiary);
268:   border-color: var(--border-medium);
269: }
270: 
271: .btn-outline {
272:   background-color: transparent;
273:   color: var(--primary-color);
274:   border: 1.5px solid var(--primary-color);
275: }
276: 
277: .btn-outline:hover {
278:   background-color: var(--primary-subtle);
279:   border-color: var(--primary-hover);
280:   color: var(--primary-hover);
281: }
282: 
283: .btn-sm {
284:   font-size: 0.825rem;
285:   padding: 0.45rem 0.9rem;
286:   border-radius: var(--radius-sm);
287: }
288: 
289: .btn-lg {
290:   font-size: 1rem;
291:   padding: 0.9rem 1.8rem;
292:   border-radius: var(--radius-md);
293: }
294: 
295: .btn-block {
296:   width: 100%;
297: }
298: 
299: .btn-icon {
300:   width: 40px;
301:   height: 40px;
302:   padding: 0;
303:   border-radius: var(--radius-full);
304:   display: inline-flex;
305:   align-items: center;
306:   justify-content: center;
307:   color: var(--text-secondary);
308:   transition: all var(--transition-fast);
309: }
310: 
311: .btn-icon:hover {
312:   background-color: var(--bg-secondary);
313:   color: var(--primary-color);
314: }
315: 
316: /* -------------------------------------------------------------------------- */
317: /* 7. BADGES & PILLS                                                          */
318: /* -------------------------------------------------------------------------- */
319: .badge {
320:   display: inline-flex;
321:   align-items: center;
322:   gap: 0.3rem;
323:   font-size: 0.75rem;
324:   font-weight: 600;
325:   padding: 0.25rem 0.65rem;
326:   border-radius: var(--radius-full);
327: }
328: 
329: .badge-sale {
330:   background-color: #FEE2E2;
331:   color: #DC2626;
332:   border: 1px solid #FECACA;
333: }
334: 
335: .badge-new {
336:   background-color: #E0E7FF;
337:   color: #4338CA;
338:   border: 1px solid #C7D2FE;
339: }
340: 
341: .badge-top {
342:   background-color: #FEF3C7;
343:   color: #B45309;
344:   border: 1px solid #FDE68A;
345: }
346: 
347: .badge-stock {
348:   background-color: var(--color-success-bg);
349:   color: var(--color-success);
350:   border: 1px solid var(--color-success-border);
351: }
352: 
353: /* -------------------------------------------------------------------------- */
354: /* 8. SHARED ANNOUNCEMENT BAR                                                 */
355: /* -------------------------------------------------------------------------- */
356: .announcement-bar {
357:   background-color: var(--text-primary);
358:   color: #F8FAFC;
359:   font-size: 0.825rem;
360:   font-weight: 500;
361:   min-height: var(--announcement-height);
362:   display: flex;
363:   align-items: center;
364:   position: relative;
365:   z-index: 50;
366:   padding: 0.35rem 1rem;
367: }
368: 
369: .announcement-bar .container {
370:   display: flex;
371:   align-items: center;
372:   justify-content: space-between;
373: }
374: 
375: .announcement-text {
376:   margin: 0 auto;
377:   text-align: center;
378:   display: flex;
379:   align-items: center;
380:   gap: 0.5rem;
381: }
382: 
383: .announcement-badge {
384:   background-color: var(--primary-color);
385:   color: #FFFFFF;
386:   font-size: 0.7rem;
387:   font-weight: 700;
388:   text-transform: uppercase;
389:   padding: 0.15rem 0.5rem;
390:   border-radius: var(--radius-full);
391:   letter-spacing: 0.05em;
392: }
393: 
394: .announcement-contact {
395:   display: flex;
396:   align-items: center;
397:   gap: 1.25rem;
398:   font-size: 0.775rem;
399:   color: #94A3B8;
400: }
401: 
402: .announcement-contact a:hover {
403:   color: #FFFFFF;
404: }
405: 
406: /* -------------------------------------------------------------------------- */
407: /* 9. SHARED HEADER & STICKY NAVBAR                                           */
408: /* -------------------------------------------------------------------------- */
409: .site-header {
410:   position: sticky;
411:   top: 0;
412:   background-color: rgba(255, 255, 255, 0.98);
413:   backdrop-filter: blur(12px);
414:   -webkit-backdrop-filter: blur(12px);
415:   border-bottom: 1px solid var(--border-light);
416:   z-index: 100;
417:   box-shadow: 0 1px 3px rgba(15, 23, 42, 0.04);
418: }
419: 
420: .navbar {
421:   height: var(--header-height);
422:   display: flex;
423:   align-items: center;
424:   justify-content: space-between;
425:   gap: 1.5rem;
426: }
427: 
428: /* Brand Logo Layout */
429: .brand-logo-link {
430:   display: flex;
431:   align-items: center;
432:   gap: 0.75rem;
433:   text-decoration: none;
434: }
435: 
436: .brand-logo-image {
437:   height: 42px;
438:   width: auto;
439:   max-width: 170px;
440:   object-fit: contain;
441:   transition: opacity var(--transition-fast), transform var(--transition-fast);
442: }
443: 
444: .brand-logo-link:hover .brand-logo-image {
445:   transform: translateY(-1px);
446: }
447: 
448: /* Hide fallback typography when the logo image renders cleanly */
449: .brand-logo-link .brand-logo-image:not([style*="display: none"]) ~ .brand-text-fallback {
450:   display: none;
451: }
452: 
453: .brand-text-fallback {
454:   display: flex;
455:   flex-direction: column;
456: }
457: 
458: .brand-title {
459:   font-family: var(--font-heading);
460:   font-weight: 800;
461:   font-size: 1.45rem;
462:   color: var(--text-primary);
463:   line-height: 1.1;
464:   letter-spacing: -0.03em;
465: }
466: 
467: .brand-title span {
468:   color: var(--primary-color);
469: }
470: 
471: .brand-sub {
472:   font-size: 0.675rem;
473:   font-weight: 600;
474:   color: var(--text-muted);
475:   text-transform: uppercase;
476:   letter-spacing: 0.08em;
477: }
478: 
479: /* Navigation Links */
480: .nav-menu {
481:   display: flex;
482:   align-items: center;
483:   gap: 1.75rem;
484: }
485: 
486: .nav-item {
487:   position: relative;
488: }
489: 
490: .nav-link {
491:   font-family: var(--font-heading);
492:   font-weight: 600;
493:   font-size: 0.925rem;
494:   color: var(--text-primary);
495:   padding: 0.5rem 0.25rem;
496:   display: flex;
497:   align-items: center;
498:   gap: 0.35rem;
499:   transition: color var(--transition-fast);
500:   position: relative;
501: }
502: 
503: .nav-link:hover,
504: .nav-link.active {
505:   color: var(--primary-color);
506: }
507: 
508: .nav-link.active::after {
509:   content: '';
510:   position: absolute;
511:   bottom: 0;
512:   left: 0;
513:   right: 0;
514:   height: 2px;
515:   background-color: var(--primary-color);
516:   border-radius: var(--radius-full);
517: }
518: 
519: /* Dropdown Menu (Shop) */
520: .has-dropdown:hover .dropdown-menu,
521: .has-dropdown:focus-within .dropdown-menu {
522:   opacity: 1;
523:   visibility: visible;
524:   transform: translateY(0);
525: }
526: 
527: .dropdown-arrow {
528:   transition: transform var(--transition-fast);
529: }
530: 
531: .has-dropdown:hover .dropdown-arrow {
532:   transform: rotate(180deg);
533: }
534: 
535: .dropdown-menu {
536:   position: absolute;
537:   top: 100%;
538:   left: 0;
539:   min-width: 250px;
540:   background-color: var(--bg-surface);
541:   border: 1px solid var(--border-light);
542:   border-radius: var(--radius-lg);
543:   box-shadow: var(--shadow-xl);
544:   padding: 0.75rem 0;
545:   opacity: 0;
546:   visibility: hidden;
547:   transform: translateY(8px);
548:   transition: all var(--transition-normal);
549:   z-index: 110;
550: }
551: 
552: .dropdown-item {
553:   display: flex;
554:   align-items: center;
555:   gap: 0.75rem;
556:   padding: 0.65rem 1.25rem;
557:   font-size: 0.875rem;
558:   font-weight: 500;
559:   color: var(--text-secondary);
560:   transition: background-color var(--transition-fast), color var(--transition-fast);
561: }
562: 
563: .dropdown-item:hover {
564:   background-color: var(--bg-secondary);
565:   color: var(--primary-color);
566: }
567: 
568: .dropdown-item svg {
569:   color: var(--text-muted);
570:   transition: color var(--transition-fast);
571: }
572: 
573: .dropdown-item:hover svg {
574:   color: var(--primary-color);
575: }
576: 
577: /* Header Action Controls (Search, Account, Cart) */
578: .nav-actions {
579:   display: flex;
580:   align-items: center;
581:   gap: 0.65rem;
582: }
583: 
584: .nav-action-btn {
585:   width: 42px;
586:   height: 42px;
587:   border-radius: var(--radius-full);
588:   display: inline-flex;
589:   align-items: center;
590:   justify-content: center;
591:   color: var(--text-primary);
592:   border: 1px solid transparent;
593:   transition: all var(--transition-fast);
594:   position: relative;
595: }
596: 
597: .nav-action-btn:hover {
598:   background-color: var(--bg-secondary);
599:   border-color: var(--border-light);
600:   color: var(--primary-color);
601: }
602: 
603: .cart-btn {
604:   position: relative;
605: }
606: 
607: .cart-count-badge {
608:   position: absolute;
609:   top: 4px;
610:   right: 4px;
611:   background-color: var(--primary-color);
612:   color: var(--text-white);
613:   font-size: 0.7rem;
614:   font-weight: 700;
615:   min-width: 19px;
616:   height: 19px;
617:   padding: 0 4px;
618:   border-radius: var(--radius-full);
619:   display: flex;
620:   align-items: center;
621:   justify-content: center;
622:   border: 2px solid var(--bg-primary);
623:   box-shadow: var(--shadow-xs);
624:   transition: transform var(--transition-fast);
625: }
626: 
627: .cart-count-badge.bump {
628:   animation: badgeBump 300ms cubic-bezier(0.175, 0.885, 0.32, 1.275);
629: }
630: 
631: @keyframes badgeBump {
632:   0% { transform: scale(1); }
633:   50% { transform: scale(1.35); }
634:   100% { transform: scale(1); }
635: }
636: 
637: /* Mobile Hamburger Toggle */
638: .mobile-menu-toggle {
639:   display: none;
640:   width: 42px;
641:   height: 42px;
642:   border-radius: var(--radius-md);
643:   border: 1px solid var(--border-light);
644:   align-items: center;
645:   justify-content: center;
646:   color: var(--text-primary);
647: }
648: 
649: /* -------------------------------------------------------------------------- */
650: /* 10. REUSABLE SLIDE-OVER CART DRAWER                                        */
651: /* -------------------------------------------------------------------------- */
652: .cart-drawer-overlay {
653:   position: fixed;
654:   inset: 0;
655:   background-color: rgba(15, 23, 42, 0.45);
656:   backdrop-filter: blur(3px);
657:   -webkit-backdrop-filter: blur(3px);
658:   z-index: 200;
659:   opacity: 0;
660:   visibility: hidden;
661:   transition: opacity var(--transition-normal), visibility var(--transition-normal);
662: }
663: 
664: .cart-drawer-overlay.is-open {
665:   opacity: 1;
666:   visibility: visible;
667: }
668: 
669: .cart-drawer {
670:   position: fixed;
671:   top: 0;
672:   right: 0;
673:   bottom: 0;
674:   width: 100%;
675:   max-width: 440px;
676:   background-color: var(--bg-surface);
677:   box-shadow: var(--shadow-drawer);
678:   z-index: 210;
679:   display: flex;
680:   flex-direction: column;
681:   transform: translateX(100%);
682:   transition: transform var(--transition-slow);
683: }
684: 
685: .cart-drawer-overlay.is-open .cart-drawer {
686:   transform: translateX(0);
687: }
688: 
689: .cart-drawer-header {
690:   padding: 1.25rem 1.5rem;
691:   border-bottom: 1px solid var(--border-light);
692:   display: flex;
693:   align-items: center;
694:   justify-content: space-between;
695: }
696: 
697: .cart-drawer-title {
698:   font-size: 1.15rem;
699:   display: flex;
700:   align-items: center;
701:   gap: 0.5rem;
702: }
703: 
704: .cart-drawer-close {
705:   width: 36px;
706:   height: 36px;
707:   border-radius: var(--radius-full);
708:   display: flex;
709:   align-items: center;
710:   justify-content: center;
711:   color: var(--text-muted);
712:   transition: all var(--transition-fast);
713: }
714: 
715: .cart-drawer-close:hover {
716:   background-color: var(--bg-secondary);
717:   color: var(--text-primary);
718: }
719: 
720: /* Free Shipping Meter inside Cart */
721: .cart-shipping-meter {
722:   background-color: var(--bg-secondary);
723:   padding: 0.85rem 1.5rem;
724:   border-bottom: 1px solid var(--border-light);
725: }
726: 
727: .shipping-meter-text {
728:   font-size: 0.825rem;
729:   font-weight: 500;
730:   margin-bottom: 0.5rem;
731:   color: var(--text-secondary);
732: }
733: 
734: .shipping-progress-bg {
735:   width: 100%;
736:   height: 6px;
737:   background-color: var(--border-light);
738:   border-radius: var(--radius-full);
739:   overflow: hidden;
740: }
741: 
742: .shipping-progress-fill {
743:   height: 100%;
744:   background-color: var(--primary-color);
745:   width: 0%;
746:   border-radius: var(--radius-full);
747:   transition: width 0.4s ease;
748: }
749: 
750: .cart-drawer-body {
751:   flex: 1;
752:   overflow-y: auto;
753:   padding: 1.25rem 1.5rem;
754: }
755: 
756: /* Empty Cart View */
757: .cart-empty-state {
758:   display: flex;
759:   flex-direction: column;
760:   align-items: center;
761:   justify-content: center;
762:   text-align: center;
763:   padding: 3rem 1rem;
764:   color: var(--text-muted);
765: }
766: 
767: .cart-empty-icon {
768:   width: 72px;
769:   height: 72px;
770:   border-radius: var(--radius-full);
771:   background-color: var(--bg-secondary);
772:   display: flex;
773:   align-items: center;
774:   justify-content: center;
775:   margin-bottom: 1rem;
776:   color: var(--text-muted);
777: }
778: 
779: .cart-empty-state h4 {
780:   margin-bottom: 0.5rem;
781:   color: var(--text-primary);
782: }
783: 
784: .cart-empty-state p {
785:   font-size: 0.875rem;
786:   margin-bottom: 1.5rem;
787: }
788: 
789: /* Cart Item Row */
790: .cart-item {
791:   display: flex;
792:   gap: 1rem;
793:   padding: 1rem 0;
794:   border-bottom: 1px solid var(--border-light);
795: }
796: 
797: .cart-item:last-child {
798:   border-bottom: none;
799: }
800: 
``````
</details>

<details><summary>Step 5 (GENERIC) Details</summary>

``````
Created At: 2026-11-30T16:09:31+05:00
Completed At: 2026-11-30T16:09:41+05:00
Created At: 2026-11-30T16:09:31+05:00
Completed At: 2026-11-30T16:09:41+05:00
Showing lines 1-800 of 2021
1: /* ==============================================================================
2:    TechVault - Gaming Gear & PC Parts E-Commerce Platform
3:    css/pages.css - Page-Specific Layouts & Component Features
4:    ==============================================================================
5:    Styles for index.html, pages/about.html, and pages/contact.html
6:    Author: Member 1 (Frontend Lead)
7:    ============================================================================== */
8: 
9: /* -------------------------------------------------------------------------- */
10: /* 1. HERO SHOWCASE SLIDER SECTION                                            */
11: /* -------------------------------------------------------------------------- */
12: .hero-section {
13:   position: relative;
14:   background: linear-gradient(180deg, #FFFFFF 0%, #F8FAFC 100%);
15:   border-bottom: 1px solid var(--border-light);
16:   overflow: hidden;
17:   padding: 3.5rem 0 4.5rem 0;
18: }
19: 
20: .hero-slider {
21:   position: relative;
22:   min-height: 480px;
23: }
24: 
25: .hero-slide {
26:   display: none;
27:   opacity: 0;
28:   transition: opacity 400ms ease;
29: }
30: 
31: .hero-slide.active {
32:   display: grid;
33:   grid-template-columns: 1.15fr 1fr;
34:   align-items: center;
35:   gap: 3.5rem;
36:   opacity: 1;
37: }
38: 
39: .hero-content {
40:   display: flex;
41:   flex-direction: column;
42:   align-items: flex-start;
43:   z-index: 2;
44: }
45: 
46: .hero-pill {
47:   display: inline-flex;
48:   align-items: center;
49:   gap: 0.5rem;
50:   background-color: var(--primary-subtle);
51:   color: var(--primary-color);
52:   font-size: 0.8rem;
53:   font-weight: 700;
54:   padding: 0.35rem 0.85rem;
55:   border-radius: var(--radius-full);
56:   border: 1px solid var(--primary-border);
57:   margin-bottom: 1.25rem;
58:   text-transform: uppercase;
59:   letter-spacing: 0.05em;
60: }
61: 
62: .hero-title {
63:   font-size: 3rem;
64:   font-weight: 800;
65:   line-height: 1.15;
66:   margin-bottom: 1.25rem;
67:   color: var(--text-primary);
68:   letter-spacing: -0.03em;
69: }
70: 
71: .hero-description {
72:   font-size: 1.1rem;
73:   color: var(--text-muted);
74:   line-height: 1.65;
75:   margin-bottom: 2rem;
76:   max-width: 520px;
77: }
78: 
79: .hero-cta-group {
80:   display: flex;
81:   align-items: center;
82:   gap: 1rem;
83:   margin-bottom: 2.25rem;
84:   flex-wrap: wrap;
85: }
86: 
87: .hero-specs-row {
88:   display: flex;
89:   align-items: center;
90:   gap: 2rem;
91:   padding-top: 1.75rem;
92:   border-top: 1px solid var(--border-light);
93:   width: 100%;
94: }
95: 
96: .hero-spec-item {
97:   display: flex;
98:   flex-direction: column;
99: }
100: 
101: .hero-spec-val {
102:   font-family: var(--font-heading);
103:   font-size: 1.25rem;
104:   font-weight: 700;
105:   color: var(--text-primary);
106: }
107: 
108: .hero-spec-lbl {
109:   font-size: 0.775rem;
110:   color: var(--text-muted);
111:   text-transform: uppercase;
112:   letter-spacing: 0.04em;
113: }
114: 
115: .hero-visual-card {
116:   position: relative;
117:   border-radius: var(--radius-xl);
118:   overflow: hidden;
119:   box-shadow: var(--shadow-xl);
120:   border: 1px solid var(--border-light);
121:   background-color: var(--bg-surface);
122:   aspect-ratio: 4 / 3;
123: }
124: 
125: .hero-visual-img {
126:   width: 100%;
127:   height: 100%;
128:   object-fit: cover;
129:   transition: transform 600ms cubic-bezier(0.16, 1, 0.3, 1);
130: }
131: 
132: .hero-visual-card:hover .hero-visual-img {
133:   transform: scale(1.03);
134: }
135: 
136: .hero-floating-badge {
137:   position: absolute;
138:   bottom: 20px;
139:   left: 20px;
140:   background-color: rgba(255, 255, 255, 0.95);
141:   backdrop-filter: blur(8px);
142:   padding: 0.65rem 1.1rem;
143:   border-radius: var(--radius-lg);
144:   display: flex;
145:   align-items: center;
146:   gap: 0.5rem;
147:   font-size: 0.825rem;
148:   font-weight: 700;
149:   color: var(--text-primary);
150:   box-shadow: var(--shadow-md);
151:   border: 1px solid var(--border-light);
152: }
153: 
154: /* Slider Controls (Dots & Arrows) */
155: .hero-controls {
156:   display: flex;
157:   align-items: center;
158:   justify-content: space-between;
159:   margin-top: 2.5rem;
160:   padding-top: 1rem;
161: }
162: 
163: .hero-dots {
164:   display: flex;
165:   align-items: center;
166:   gap: 0.6rem;
167: }
168: 
169: .hero-dot {
170:   width: 12px;
171:   height: 12px;
172:   border-radius: var(--radius-full);
173:   background-color: var(--border-medium);
174:   transition: all var(--transition-normal);
175:   cursor: pointer;
176: }
177: 
178: .hero-dot.active {
179:   width: 34px;
180:   background-color: var(--primary-color);
181: }
182: 
183: .hero-arrows {
184:   display: flex;
185:   align-items: center;
186:   gap: 0.5rem;
187: }
188: 
189: .hero-arrow-btn {
190:   width: 40px;
191:   height: 40px;
192:   border-radius: var(--radius-full);
193:   border: 1px solid var(--border-light);
194:   background-color: var(--bg-surface);
195:   display: flex;
196:   align-items: center;
197:   justify-content: center;
198:   color: var(--text-primary);
199:   transition: all var(--transition-fast);
200: }
201: 
202: .hero-arrow-btn:hover {
203:   background-color: var(--primary-subtle);
204:   border-color: var(--primary-color);
205:   color: var(--primary-color);
206: }
207: 
208: /* -------------------------------------------------------------------------- */
209: /* 2. TRUST VALUE PROPOSITIONS BAR                                            */
210: /* -------------------------------------------------------------------------- */
211: .trust-bar {
212:   background-color: var(--bg-surface);
213:   border-bottom: 1px solid var(--border-light);
214:   padding: 2.25rem 0;
215: }
216: 
217: .trust-grid {
218:   display: grid;
219:   grid-template-columns: repeat(4, 1fr);
220:   gap: 2rem;
221: }
222: 
223: .trust-card {
224:   display: flex;
225:   align-items: flex-start;
226:   gap: 1rem;
227: }
228: 
229: .trust-icon-box {
230:   width: 46px;
231:   height: 46px;
232:   border-radius: var(--radius-md);
233:   background-color: var(--primary-subtle);
234:   color: var(--primary-color);
235:   display: flex;
236:   align-items: center;
237:   justify-content: center;
238:   flex-shrink: 0;
239:   border: 1px solid var(--primary-border);
240: }
241: 
242: .trust-card h4 {
243:   font-size: 0.95rem;
244:   margin-bottom: 0.2rem;
245: }
246: 
247: .trust-card p {
248:   font-size: 0.825rem;
249:   color: var(--text-muted);
250:   line-height: 1.4;
251: }
252: 
253: /* -------------------------------------------------------------------------- */
254: /* 3. LIVE FLASH-SALE COUNTDOWN BANNER SECTION                                */
255: /* -------------------------------------------------------------------------- */
256: .flash-sale-section {
257:   padding: 4.5rem 0;
258:   background-color: #0F172A;
259:   color: #FFFFFF;
260:   position: relative;
261:   overflow: hidden;
262: }
263: 
264: .flash-sale-section::before {
265:   content: '';
266:   position: absolute;
267:   top: -50%;
268:   right: -20%;
269:   width: 600px;
270:   height: 600px;
271:   background: radial-gradient(circle, rgba(37, 99, 235, 0.2) 0%, rgba(15, 23, 42, 0) 70%);
272:   pointer-events: none;
273: }
274: 
275: .flash-sale-card {
276:   background-color: #1E293B;
277:   border: 1px solid #334155;
278:   border-radius: var(--radius-xl);
279:   padding: 2.75rem;
280:   display: grid;
281:   grid-template-columns: 1.2fr 1fr;
282:   align-items: center;
283:   gap: 3.5rem;
284:   box-shadow: var(--shadow-xl);
285: }
286: 
287: .flash-header-pill {
288:   display: inline-flex;
289:   align-items: center;
290:   gap: 0.4rem;
291:   background-color: #EF4444;
292:   color: #FFFFFF;
293:   font-size: 0.775rem;
294:   font-weight: 700;
295:   text-transform: uppercase;
296:   padding: 0.35rem 0.85rem;
297:   border-radius: var(--radius-full);
298:   margin-bottom: 1rem;
299:   letter-spacing: 0.06em;
300: }
301: 
302: .flash-title {
303:   color: #FFFFFF;
304:   font-size: 2.2rem;
305:   margin-bottom: 0.5rem;
306: }
307: 
308: .flash-product-name {
309:   font-size: 1.15rem;
310:   color: #93C5FD;
311:   margin-bottom: 1.25rem;
312: }
313: 
314: /* Real-time Countdown Grid */
315: .countdown-container {
316:   margin: 1.75rem 0;
317: }
318: 
319: .countdown-label {
320:   font-size: 0.8rem;
321:   color: #94A3B8;
322:   text-transform: uppercase;
323:   letter-spacing: 0.05em;
324:   margin-bottom: 0.75rem;
325:   display: block;
326: }
327: 
328: .countdown-timer {
329:   display: flex;
330:   align-items: center;
331:   gap: 0.75rem;
332: }
333: 
334: .timer-unit {
335:   background-color: #0F172A;
336:   border: 1px solid #334155;
337:   border-radius: var(--radius-md);
338:   padding: 0.75rem 1rem;
339:   min-width: 76px;
340:   text-align: center;
341: }
342: 
343: .timer-number {
344:   font-family: var(--font-heading);
345:   font-size: 1.9rem;
346:   font-weight: 800;
347:   color: #FFFFFF;
348:   line-height: 1;
349: }
350: 
351: .timer-label {
352:   font-size: 0.675rem;
353:   color: #94A3B8;
354:   text-transform: uppercase;
355:   letter-spacing: 0.06em;
356:   margin-top: 0.25rem;
357: }
358: 
359: .timer-separator {
360:   font-size: 1.75rem;
361:   font-weight: 700;
362:   color: #64748B;
363:   user-select: none;
364: }
365: 
366: /* Flash Stock Progress Bar */
367: .flash-stock-bar {
368:   margin: 1.5rem 0;
369: }
370: 
371: .flash-stock-info {
372:   display: flex;
373:   align-items: center;
374:   justify-content: space-between;
375:   font-size: 0.825rem;
376:   color: #CBD5E1;
377:   margin-bottom: 0.45rem;
378: }
379: 
380: .flash-progress-track {
381:   width: 100%;
382:   height: 8px;
383:   background-color: #334155;
384:   border-radius: var(--radius-full);
385:   overflow: hidden;
386: }
387: 
388: .flash-progress-fill {
389:   height: 100%;
390:   background: linear-gradient(90deg, #F59E0B, #EF4444);
391:   border-radius: var(--radius-full);
392: }
393: 
394: .flash-pricing {
395:   display: flex;
396:   align-items: baseline;
397:   gap: 1rem;
398:   margin-bottom: 1.75rem;
399: }
400: 
401: .flash-price-current {
402:   font-size: 2rem;
403:   font-weight: 800;
404:   color: #FFFFFF;
405: }
406: 
407: .flash-price-orig {
408:   font-size: 1.25rem;
409:   color: #64748B;
410:   text-decoration: line-through;
411: }
412: 
413: .flash-savings-tag {
414:   background-color: rgba(16, 185, 129, 0.2);
415:   color: #34D399;
416:   border: 1px solid rgba(16, 185, 129, 0.4);
417:   font-size: 0.8rem;
418:   font-weight: 700;
419:   padding: 0.2rem 0.6rem;
420:   border-radius: var(--radius-full);
421: }
422: 
423: .flash-image-wrapper {
424:   position: relative;
425:   border-radius: var(--radius-lg);
426:   overflow: hidden;
427:   border: 1px solid #334155;
428:   background-color: #0F172A;
429: }
430: 
431: .flash-image-wrapper img {
432:   width: 100%;
433:   height: 100%;
434:   object-fit: cover;
435:   transition: transform 0.5s ease;
436: }
437: 
438: .flash-image-wrapper:hover img {
439:   transform: scale(1.04);
440: }
441: 
442: /* -------------------------------------------------------------------------- */
443: /* 4. DYNAMIC FEATURED PRODUCTS SHOWCASE SECTION                              */
444: /* -------------------------------------------------------------------------- */
445: .filter-toolbar {
446:   display: flex;
447:   align-items: center;
448:   justify-content: space-between;
449:   gap: 1rem;
450:   margin-bottom: 2.5rem;
451:   flex-wrap: wrap;
452: }
453: 
454: .category-pills {
455:   display: flex;
456:   align-items: center;
457:   gap: 0.5rem;
458:   flex-wrap: wrap;
459: }
460: 
461: .filter-pill {
462:   font-family: var(--font-heading);
463:   font-size: 0.875rem;
464:   font-weight: 600;
465:   padding: 0.55rem 1.15rem;
466:   border-radius: var(--radius-full);
467:   background-color: var(--bg-surface);
468:   color: var(--text-secondary);
469:   border: 1px solid var(--border-light);
470:   transition: all var(--transition-fast);
471: }
472: 
473: .filter-pill:hover {
474:   background-color: var(--bg-secondary);
475:   border-color: var(--border-medium);
476:   color: var(--text-primary);
477: }
478: 
479: .filter-pill.active {
480:   background-color: var(--primary-color);
481:   color: #FFFFFF;
482:   border-color: var(--primary-color);
483:   box-shadow: 0 2px 6px rgba(37, 99, 235, 0.25);
484: }
485: 
486: .filter-actions {
487:   display: flex;
488:   align-items: center;
489:   gap: 0.75rem;
490:   flex-wrap: wrap;
491: }
492: 
493: .filter-search-box {
494:   position: relative;
495:   min-width: 240px;
496: }
497: 
498: .filter-search-input {
499:   width: 100%;
500:   padding: 0.55rem 1rem 0.55rem 2.25rem;
501:   font-size: 0.875rem;
502:   border: 1px solid var(--border-light);
503:   border-radius: var(--radius-md);
504:   background-color: var(--bg-surface);
505:   color: var(--text-primary);
506:   transition: border-color var(--transition-fast);
507: }
508: 
509: .filter-search-input:focus {
510:   border-color: var(--primary-color);
511:   box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.12);
512: }
513: 
514: .filter-search-icon {
515:   position: absolute;
516:   left: 0.75rem;
517:   top: 50%;
518:   transform: translateY(-50%);
519:   color: var(--text-muted);
520:   pointer-events: none;
521: }
522: 
523: .sort-select-wrapper {
524:   position: relative;
525: }
526: 
527: .sort-select {
528:   appearance: none;
529:   -webkit-appearance: none;
530:   padding: 0.55rem 2.25rem 0.55rem 1rem;
531:   font-size: 0.875rem;
532:   font-weight: 500;
533:   border: 1px solid var(--border-light);
534:   border-radius: var(--radius-md);
535:   background-color: var(--bg-surface);
536:   color: var(--text-primary);
537:   cursor: pointer;
538:   background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%2364748B' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E");
539:   background-repeat: no-repeat;
540:   background-position: right 0.75rem center;
541: }
542: 
543: .sort-select:focus {
544:   border-color: var(--primary-color);
545: }
546: 
547: /* Products Responsive Grid */
548: .products-grid {
549:   display: grid;
550:   grid-template-columns: repeat(4, 1fr);
551:   gap: 1.75rem;
552: }
553: 
554: /* Individual Product Card */
555: .product-card {
556:   background-color: var(--bg-surface);
557:   border: 1px solid var(--border-light);
558:   border-radius: var(--radius-lg);
559:   overflow: hidden;
560:   display: flex;
561:   flex-direction: column;
562:   position: relative;
563: }
564: 
565: .product-thumb-wrapper {
566:   position: relative;
567:   background-color: var(--bg-secondary);
568:   aspect-ratio: 1 / 1;
569:   overflow: hidden;
570:   display: flex;
571:   align-items: center;
572:   justify-content: center;
573: }
574: 
575: .product-img {
576:   width: 100%;
577:   height: 100%;
578:   object-fit: cover;
579:   transition: transform 0.4s ease;
580: }
581: 
582: .product-card:hover .product-img {
583:   transform: scale(1.05);
584: }
585: 
586: .product-badge-tag {
587:   position: absolute;
588:   top: 12px;
589:   left: 12px;
590:   z-index: 2;
591: }
592: 
593: .product-quick-specs {
594:   position: absolute;
595:   bottom: 10px;
596:   left: 10px;
597:   right: 10px;
598:   background: rgba(255, 255, 255, 0.94);
599:   backdrop-filter: blur(4px);
600:   padding: 0.4rem 0.65rem;
601:   border-radius: var(--radius-sm);
602:   font-size: 0.72rem;
603:   color: var(--text-secondary);
604:   white-space: nowrap;
605:   overflow: hidden;
606:   text-overflow: ellipsis;
607:   border: 1px solid var(--border-light);
608:   opacity: 0;
609:   transform: translateY(6px);
610:   transition: all var(--transition-fast);
611: }
612: 
613: .product-card:hover .product-quick-specs {
614:   opacity: 1;
615:   transform: translateY(0);
616: }
617: 
618: .product-body {
619:   padding: 1.25rem;
620:   display: flex;
621:   flex-direction: column;
622:   flex: 1;
623: }
624: 
625: .product-brand {
626:   font-size: 0.75rem;
627:   font-weight: 600;
628:   text-transform: uppercase;
629:   color: var(--text-muted);
630:   letter-spacing: 0.05em;
631:   margin-bottom: 0.35rem;
632: }
633: 
634: .product-title {
635:   font-size: 0.975rem;
636:   font-weight: 700;
637:   color: var(--text-primary);
638:   line-height: 1.35;
639:   margin-bottom: 0.65rem;
640:   display: -webkit-box;
641:   -webkit-line-clamp: 2;
642:   -webkit-box-orient: vertical;
643:   overflow: hidden;
644:   height: 2.7em;
645: }
646: 
647: .product-rating-row {
648:   display: flex;
649:   align-items: center;
650:   gap: 0.4rem;
651:   font-size: 0.8rem;
652:   margin-bottom: 1rem;
653: }
654: 
655: .stars-container {
656:   color: #F59E0B;
657:   display: flex;
658:   align-items: center;
659: }
660: 
661: .rating-count {
662:   color: var(--text-muted);
663:   font-size: 0.75rem;
664: }
665: 
666: .product-card-footer {
667:   margin-top: auto;
668:   padding-top: 0.85rem;
669:   border-top: 1px solid var(--border-light);
670:   display: flex;
671:   align-items: center;
672:   justify-content: space-between;
673:   gap: 0.5rem;
674: }
675: 
676: .product-price-box {
677:   display: flex;
678:   flex-direction: column;
679: }
680: 
681: .product-price-current {
682:   font-family: var(--font-heading);
683:   font-size: 1.15rem;
684:   font-weight: 800;
685:   color: var(--text-primary);
686:   line-height: 1.2;
687: }
688: 
689: .product-price-orig {
690:   font-size: 0.775rem;
691:   color: var(--text-light);
692:   text-decoration: line-through;
693: }
694: 
695: .btn-add-cart {
696:   padding: 0.55rem 0.95rem;
697:   font-size: 0.825rem;
698: }
699: 
700: /* Empty Filter State */
701: .products-empty-state {
702:   grid-column: 1 / -1;
703:   text-align: center;
704:   padding: 4.5rem 1rem;
705:   background-color: var(--bg-surface);
706:   border: 1px dashed var(--border-medium);
707:   border-radius: var(--radius-lg);
708: }
709: 
710: .empty-state-icon {
711:   width: 64px;
712:   height: 64px;
713:   border-radius: var(--radius-full);
714:   background-color: var(--bg-secondary);
715:   color: var(--text-muted);
716:   display: flex;
717:   align-items: center;
718:   justify-content: center;
719:   margin: 0 auto 1.25rem auto;
720: }
721: 
722: .products-empty-state h3 {
723:   margin-bottom: 0.5rem;
724: }
725: 
726: .products-empty-state p {
727:   color: var(--text-muted);
728:   margin-bottom: 1.5rem;
729: }
730: 
731: /* -------------------------------------------------------------------------- */
732: /* 5. INTERACTIVE BUNDLE SAVINGS CALCULATOR SECTION                            */
733: /* -------------------------------------------------------------------------- */
734: .bundle-calculator-grid {
735:   display: grid;
736:   grid-template-columns: 1.4fr 1fr;
737:   gap: 2.5rem;
738:   align-items: flex-start;
739: }
740: 
741: .bundle-picker-card {
742:   background-color: var(--bg-surface);
743:   border: 1px solid var(--border-light);
744:   border-radius: var(--radius-xl);
745:   padding: 2rem;
746:   box-shadow: var(--shadow-sm);
747: }
748: 
749: .bundle-item-row {
750:   display: flex;
751:   align-items: center;
752:   gap: 1.25rem;
753:   padding: 1.15rem 0;
754:   border-bottom: 1px solid var(--border-light);
755:   cursor: pointer;
756:   user-select: none;
757:   transition: background-color var(--transition-fast);
758: }
759: 
760: .bundle-item-row:last-child {
761:   border-bottom: none;
762: }
763: 
764: .bundle-checkbox-wrapper {
765:   position: relative;
766:   display: flex;
767:   align-items: center;
768: }
769: 
770: .bundle-checkbox {
771:   width: 22px;
772:   height: 22px;
773:   border: 2px solid var(--border-dark);
774:   border-radius: var(--radius-xs);
775:   cursor: pointer;
776:   accent-color: var(--primary-color);
777: }
778: 
779: .bundle-item-info {
780:   flex: 1;
781: }
782: 
783: .bundle-item-role {
784:   font-size: 0.75rem;
785:   font-weight: 700;
786:   color: var(--primary-color);
787:   text-transform: uppercase;
788:   letter-spacing: 0.05em;
789: }
790: 
791: .bundle-item-name {
792:   font-size: 0.95rem;
793:   font-weight: 600;
794:   color: var(--text-primary);
795:   margin: 0.15rem 0;
796: }
797: 
798: .bundle-item-specs {
799:   font-size: 0.8rem;
800:   color: var(--text-muted);
``````
</details>

<details><summary>Step 6 (GENERIC) Details</summary>

``````
Created At: 2026-11-30T16:09:31+05:00
Completed At: 2026-11-30T16:09:41+05:00
Created At: 2026-11-30T16:09:31+05:00
Completed At: 2026-11-30T16:09:41+05:00
Showing lines 1-496 of 496
1: /**
2:  * ==============================================================================
3:  * TechVault - Gaming Gear & PC Parts E-Commerce Platform
4:  * Shared Data Catalog & Global Site Configuration
5:  * ==============================================================================
6:  * This file serves as the centralized data source for all 15 pages of the project.
7:  * Teammates can edit the brand details, products, categories, branches, and FAQs
8:  * in this single file without touching multiple HTML documents.
9:  */
10: 
11: // Global Brand and Store Configuration
12: const SITE_CONFIG = {
13:   brandName: "TechVault",
14:   brandSubtitle: "Gaming Gear & PC Parts",
15:   tagline: "High-Performance PC Hardware & Esports Gear",
16:   logoImagePath: "assets/images/logo.png", // Path relative to root (index.html)
17:   logoLightImagePath: "assets/images/logo-light.png",
18:   subpageLogoImagePath: "../assets/images/logo.png", // Path relative to pages/
19:   subpageLogoLightImagePath: "../assets/images/logo-light.png",
20:   useImageLogo: true, // Set to false to switch to modern typography logo mark
21:   currency: "PKR",
22:   currencySymbol: "PKR ",
23:   freeShippingThreshold: 25000, // PKR 25,000
24:   supportPhone: "+92 (0) 42 3578 9911",
25:   supportEmail: "support@techvault.pk",
26:   supportHours: "Mon - Sat: 11:00 AM - 9:00 PM PKT",
27:   announcementText: "⚡ FLASH SALE: Up to 20% OFF on Gen-4 NVMe SSDs & Liquid Coolers • Free Express Nationwide Shipping over PKR 25,000",
28:   academicDisclaimer: "Product visuals and hardware brand marks are curated for university academic coursework showcase purposes."
29: };
30: 
31: // 3 Featured Hero Showcase Slides
32: const HERO_SLIDES = [
33:   {
34:     id: 1,
35:     tag: "Next-Gen Architecture",
36:     title: "Uncompromising Power for 4K Esports & Creation",
37:     description: "Equip your battlestation with factory-overclocked NVIDIA RTX 40-Series GPUs and AMD Ryzen 7000X3D processors. Thermally engineered for zero throttling.",
38:     ctaPrimaryText: "Explore GPU Lineup",
39:     ctaPrimaryLink: "pages/gpus.html",
40:     ctaSecondaryText: "Build Custom Rig",
41:     ctaSecondaryLink: "pages/pc-builder.html",
42:     badge: "Official Brand Warranty",
43:     image: "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&w=1200&q=80",
44:     stats: [
45:       { label: "Memory Bandwidth", value: "716 GB/s" },
46:       { label: "Boost Clock", value: "2.55 GHz" },
47:       { label: "Warranty", value: "3 Years Official" }
48:     ]
49:   },
50:   {
51:     id: 2,
52:     tag: "Esports Precision",
53:     title: "Millisecond Dominance. Ultra-Lightweight Control.",
54:     description: "Experience optical-magnetic switches, 8000Hz polling rates, and tactile mechanical acoustic tuning crafted for tournament-level accuracy.",
55:     ctaPrimaryText: "Shop Peripherals",
56:     ctaPrimaryLink: "pages/peripherals.html",
57:     ctaSecondaryText: "View Keyboards",
58:     ctaSecondaryLink: "pages/peripherals.html",
59:     badge: "Esports Certified",
60:     image: "https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?auto=format&fit=crop&w=1200&q=80",
61:     stats: [
62:       { label: "Polling Rate", value: "8,000 Hz" },
63:       { label: "Switch Lifespan", value: "100M Clicks" },
64:       { label: "Weight", value: "54 Grams" }
65:     ]
66:   },
67:   {
68:     id: 3,
69:     tag: "Custom Rig Builders",
70:     title: "Hand-Crafted Performance Systems, Stress-Tested.",
71:     description: "Precision cable management, custom closed-loop liquid cooling, and thermal paste application with 24-hour AIDA64 stress certification.",
72:     ctaPrimaryText: "Configure Your Rig",
73:     ctaPrimaryLink: "pages/pc-builder.html",
74:     ctaSecondaryText: "View Completed Builds",
75:     ctaSecondaryLink: "pages/about.html",
76:     badge: "Turnkey Ready",
77:     image: "https://images.unsplash.com/photo-1593640408182-31c70c8268f5?auto=format&fit=crop&w=1200&q=80",
78:     stats: [
79:       { label: "Stress Test", value: "24-Hr Certified" },
80:       { label: "Cable Route", value: "Custom Sleeved" },
81:       { label: "Labor Warranty", value: "Lifetime Support" }
82:     ]
83:   }
84: ];
85: 
86: // Weekly Flash Deal Configuration
87: const FLASH_DEAL = {
88:   id: "deal-01",
89:   productId: 1, // Points to RTX 4080 Super
90:   title: "Flagship Weekend Flash Deal",
91:   subtitle: "Limited Allocation • Direct Distribution Import",
92:   productName: "NVIDIA GeForce RTX 4080 Super 16GB OC Edition",
93:   category: "Graphics Cards",
94:   originalPrice: 325000,
95:   dealPrice: 289999,
96:   savings: 35001,
97:   discountPercentage: 11,
98:   rating: 4.9,
99:   reviewsCount: 142,
100:   image: "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&w=800&q=80",
101:   unitsTotal: 30,
102:   unitsClaimed: 24, // 80% claimed
103:   specs: [
104:     "16GB GDDR6X 256-Bit VRAM",
105:     "Ada Lovelace 4nm Architecture",
106:     "Triple Axial-Tech Fan Cooling",
107:     "Dual BIOS (Quiet & Performance)"
108:   ],
109:   // Countdown ends 48 hours from today
110:   hoursRemaining: 47,
111:   minutesRemaining: 59,
112:   secondsRemaining: 45
113: };
114: 
115: // Main Product Catalog (8 Realistic PC Parts & Gaming Gear Items)
116: const PRODUCTS = [
117:   {
118:     id: 1,
119:     name: "NVIDIA GeForce RTX 4080 Super 16GB OC Edition",
120:     brand: "ASUS ROG Strix",
121:     category: "components",
122:     categoryLabel: "Graphics Cards",
123:     price: 289999,
124:     originalPrice: 325000,
125:     rating: 4.9,
126:     reviewsCount: 142,
127:     badge: "Sale -11%",
128:     badgeType: "sale",
129:     inStock: true,
130:     stockCount: 6,
131:     sku: "CR-GPU-4080S-16G",
132:     image: "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&w=800&q=80",
133:     specs: ["16GB GDDR6X", "DLSS 3.5 & Frame Gen", "Triple Fan Axial Cooling", "PCIe 4.0 x16"],
134:     description: "The ultimate 4K high-framerate GPU engineered with cast alloy shroud, reinforced frame, and vapor chamber cooling for sustained boost clocks."
135:   },
136:   {
137:     id: 2,
138:     name: "AMD Ryzen 7 7800X3D Desktop Gaming Processor",
139:     brand: "AMD",
140:     category: "components",
141:     categoryLabel: "Processors",
142:     price: 114500,
143:     originalPrice: 128000,
144:     rating: 5.0,
145:     reviewsCount: 218,
146:     badge: "Top Seller",
147:     badgeType: "top",
148:     inStock: true,
149:     stockCount: 14,
150:     sku: "CR-CPU-R7-7800X3D",
151:     image: "https://images.unsplash.com/photo-1555680202-c86f0e12f086?auto=format&fit=crop&w=800&q=80",
152:     specs: ["8 Cores / 16 Threads", "96MB 3D V-Cache", "5.0 GHz Max Boost", "AM5 Socket / 120W TDP"],
153:     description: "The world's premier pure gaming processor with 3D V-Cache architecture delivering incredible frametimes and ultra-low power consumption."
154:   },
155:   {
156:     id: 3,
157:     name: "Apex Pro TKL Wireless Mechanical Gaming Keyboard",
158:     brand: "SteelSeries",
159:     category: "peripherals",
160:     categoryLabel: "Keyboards",
161:     price: 68500,
162:     originalPrice: 75000,
163:     rating: 4.8,
164:     reviewsCount: 96,
165:     badge: "Staff Pick",
166:     badgeType: "featured",
167:     inStock: true,
168:     stockCount: 9,
169:     sku: "CR-KB-APEX-TKL",
170:     image: "https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?auto=format&fit=crop&w=800&q=80",
171:     specs: ["OmniPoint 2.0 Adjustable Actuation", "OLED Smart Display", "Aircraft Grade Aluminum", "Quantum 2.0 Dual Wireless"],
172:     description: "Adjust key sensitivity down to 0.1mm for lightning reactions. Features Rapid Trigger, custom per-key RGB, and PBT double-shot keycaps."
173:   },
174:   {
175:     id: 4,
176:     name: "Razer DeathAdder V3 Pro Ultra-Lightweight Mouse",
177:     brand: "Razer",
178:     category: "peripherals",
179:     categoryLabel: "Mice",
180:     price: 38900,
181:     originalPrice: 43500,
182:     rating: 4.9,
183:     reviewsCount: 164,
184:     badge: "Esports Choice",
185:     badgeType: "top",
186:     inStock: true,
187:     stockCount: 18,
188:     sku: "CR-MS-DAV3-PRO",
189:     image: "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?auto=format&fit=crop&w=800&q=80",
190:     specs: ["63 Grams Ultra-Light", "Focus Pro 30K Optical Sensor", "Gen-3 Optical Switches", "90 Hours Battery Life"],
191:     description: "Refined ergonomic form factor favored by international esports professionals. Zero smoothing, zero acceleration, and instantaneous tactile response."
192:   },
193:   {
194:     id: 5,
195:     name: "Samsung 990 PRO 2TB PCIe 4.0 NVMe M.2 SSD",
196:     brand: "Samsung",
197:     category: "components",
198:     categoryLabel: "Storage",
199:     price: 48900,
200:     originalPrice: 56000,
201:     rating: 4.9,
202:     reviewsCount: 310,
203:     badge: "Sale -13%",
204:     badgeType: "sale",
205:     inStock: true,
206:     stockCount: 22,
207:     sku: "CR-SSD-990P-2TB",
208:     image: "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?auto=format&fit=crop&w=800&q=80",
209:     specs: ["7,450 MB/s Read Speed", "6,900 MB/s Write Speed", "Samsung V-NAND TLC", "Nickel-Coated Controller"],
210:     description: "Maximize your PCIe 4.0 bandwidth with industry-leading read speeds, blazing thermal control, and PlayStation 5 & high-end PC compatibility."
211:   },
212:   {
213:     id: 6,
214:     name: "ASUS ROG Swift OLED PG27AQDM 27\" 240Hz Gaming Monitor",
215:     brand: "ASUS ROG",
216:     category: "displays",
217:     categoryLabel: "Monitors",
218:     price: 245000,
219:     originalPrice: 275000,
220:     rating: 4.8,
221:     reviewsCount: 82,
222:     badge: "OLED Flagship",
223:     badgeType: "featured",
224:     inStock: true,
225:     stockCount: 4,
226:     sku: "CR-MON-PG27-OLED",
227:     image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=800&q=80",
228:     specs: ["2560 x 1440 QHD OLED", "240Hz Refresh Rate", "0.03ms (GTG) Response", "99% DCI-P3 Color Gamut"],
229:     description: "Near-instantaneous response times with infinite contrast ratio and deep blacks. Custom heatsink design reduces burn-in risk significantly."
230:   },
231:   {
232:     id: 7,
233:     name: "NZXT Kraken Elite 360 RGB AIO Liquid CPU Cooler",
234:     brand: "NZXT",
235:     category: "components",
236:     categoryLabel: "Cooling",
237:     price: 64500,
238:     originalPrice: 72000,
239:     rating: 4.7,
240:     reviewsCount: 65,
241:     badge: "RGB Custom",
242:     badgeType: "new",
243:     inStock: true,
244:     stockCount: 7,
245:     sku: "CR-CLR-KRK-360",
246:     image: "https://images.unsplash.com/photo-1587202372634-32705e3bf49c?auto=format&fit=crop&w=800&q=80",
247:     specs: ["360mm Aluminum Radiator", "2.36\" Wide-Angle LCD Screen", "Asetek 7th Gen Pump", "3x F120 RGB Core Fans"],
248:     description: "Keep high-TDP multi-core CPUs ice-cold while displaying custom real-time temperature telemetry or custom GIFs on the brilliant pump LCD."
249:   },
250:   {
251:     id: 8,
252:     name: "Corsair RM850x Shift 80+ Gold Fully Modular ATX Power Supply",
253:     brand: "Corsair",
254:     category: "components",
255:     categoryLabel: "Power Supplies",
256:     price: 41500,
257:     originalPrice: 47000,
258:     rating: 4.9,
259:     reviewsCount: 114,
260:     badge: "ATX 3.0 Ready",
261:     badgeType: "new",
262:     inStock: true,
263:     stockCount: 11,
264:     sku: "CR-PSU-RM850X-SHFT",
265:     image: "https://images.unsplash.com/photo-1544652478-6653e09f18a2?auto=format&fit=crop&w=800&q=80",
266:     specs: ["850W 80-PLUS Gold Certified", "Revolutionary Side Cable Interface", "PCIe 5.0 12VHPWR Included", "10-Year Corsair Warranty"],
267:     description: "Side-mounted modular cable connectors allow effortless cable management and cleaner interior airflow in contemporary mid-tower cases."
268:   }
269: ];
270: 
271: // Interactive Hardware Bundle Builder Items
272: const BUNDLE_ITEMS = [
273:   {
274:     id: "bundle-gpu",
275:     productId: 1,
276:     name: "NVIDIA RTX 4080 Super 16GB OC Edition",
277:     role: "Graphics Accelerator",
278:     price: 289999,
279:     defaultSelected: true,
280:     specsSummary: "16GB GDDR6X • DLSS 3.5"
281:   },
282:   {
283:     id: "bundle-cpu",
284:     productId: 2,
285:     name: "AMD Ryzen 7 7800X3D Desktop Processor",
286:     role: "Core Gaming CPU",
287:     price: 114500,
288:     defaultSelected: true,
289:     specsSummary: "8 Cores • 96MB 3D V-Cache"
290:   },
291:   {
292:     id: "bundle-kb",
293:     productId: 3,
294:     name: "Apex Pro TKL Wireless Mechanical Keyboard",
295:     role: "Esports Keyboard",
296:     price: 68500,
297:     defaultSelected: true,
298:     specsSummary: "OmniPoint 2.0 • Rapid Trigger"
299:   },
300:   {
301:     id: "bundle-mouse",
302:     productId: 4,
303:     name: "Razer DeathAdder V3 Pro Ultra-Lightweight Mouse",
304:     role: "Precision Mouse",
305:     price: 38900,
306:     defaultSelected: false,
307:     specsSummary: "63g • 30K Optical Sensor"
308:   }
309: ];
310: 
311: // Nationwide Store Locations
312: const STORE_BRANCHES = [
313:   {
314:     id: "islamabad",
315:     name: "TechVault Blue Area Flagship",
316:     shortName: "Islamabad — Blue Area Flagship",
317:     city: "Islamabad",
318:     area: "Blue Area",
319:     address: "Unit 3-5, Beverly Centre, Jinnah Avenue, Blue Area, Islamabad",
320:     phone: "+92 (0) 51 280 4455",
321:     email: "islamabad@techvault.pk",
322:     hours: "Mon - Sat: 11:00 AM - 10:00 PM PKT",
323:     openHour: 11,
324:     closeHour: 22,
325:     turnaround: "Same-Day Diagnostics & Express RMA Hub",
326:     leadTechnician: "Hamza Tariq (Lead Systems Architect)",
327:     benchmarkingBenches: "4x Open-Air Thermocouple Benches",
328:     features: [
329:       "Custom Watercooling Cleanroom",
330:       "Esports 540Hz Rig Testing Lab",
331:       "Direct RMA Replacement Hub",
332:       "Clean Cable Routing & Sleeving Bar"
333:     ],
334:     mapQuery: "Beverly Centre, Blue Area, Islamabad"
335:   },
336:   {
337:     id: "lahore",
338:     name: "TechVault Gulberg Studio",
339:     shortName: "Lahore — Gulberg Studio",
340:     city: "Lahore",
341:     area: "Gulberg III",
342:     address: "Shop 14-18, Ground Floor, Hafeez Center, Main Boulevard, Gulberg III, Lahore",
343:     phone: "+92 (0) 42 3578 9911",
344:     email: "lahore@techvault.pk",
345:     hours: "Mon - Sat: 11:30 AM - 9:30 PM PKT",
346:     openHour: 11.5,
347:     closeHour: 21.5,
348:     turnaround: "24-Hour Stress Testing & Liquid Cooling Lab",
349:     leadTechnician: "Zubair Ahmed (Thermal Engineering Specialist)",
350:     benchmarkingBenches: "6x Custom Loop Test Stations",
351:     features: [
352:       "Acoustic Noise Floor Chamber",
353:       "High-TDP Thermal Chamber",
354:       "Official Distributor Warranty Desk",
355:       "Workstation Consultation Lounge"
356:     ],
357:     mapQuery: "Hafeez Center, Gulberg III, Lahore"
358:   },
359:   {
360:     id: "karachi",
361:     name: "TechVault Clifton Tech Hub",
362:     shortName: "Karachi — Clifton Tech Hub",
363:     city: "Karachi",
364:     area: "Clifton",
365:     address: "Ground Level, Block 4, Clifton / Techno City Hub, Karachi",
366:     phone: "+92 (0) 21 3241 8822",
367:     email: "karachi@techvault.pk",
368:     hours: "Mon - Sat: 11:00 AM - 9:00 PM PKT",
369:     openHour: 11,
370:     closeHour: 21,
371:     turnaround: "Enterprise Multi-GPU & AI Workstation Center",
372:     leadTechnician: "Bilal Farooq (Hardware Diagnostics Engineer)",
373:     benchmarkingBenches: "4x High-TDP Server & Multi-GPU Racks",
374:     features: [
375:       "Enterprise Multi-GPU Rig Lab",
376:       "GPU Thermal Pad & Paste Repasting",
377:       "Same-Day Karachi Express Dispatch",
378:       "RMA Quick Swap Locker"
379:     ],
380:     mapQuery: "Block 4, Clifton, Karachi"
381:   }
382: ];
383: 
384: // Frequently Asked Questions
385: const FAQS = [
386:   {
387:     id: "faq-shipping",
388:     question: "How long does shipping take across Pakistan, and are high-end hardware shipments fully insured?",
389:     answer: "We partner with TCS Express and Leopard Courier with 100% full transit insurance against damage or loss. Orders delivered to Islamabad, Rawalpindi, Lahore, and Karachi arrive within 24 to 48 hours. Other cities nationwide are fulfilled in 2 to 4 business days. All PC builds and hardware orders over PKR 25,000 enjoy complimentary express shipping in heavy-duty reinforced packaging with internal antistatic expanding foam protection."
390:   },
391:   {
392:     id: "faq-assembly",
393:     question: "What does your custom PC assembly, cable management, and stress-testing protocol entail?",
394:     answer: "Every custom rig built by TechVault undergoes a rigorous 24-hour validation protocol. Our certified hardware technicians assemble your chosen components with millimeter-precision custom velcro/zip cable channeling, flash the latest stable motherboard BIOS, enable optimized EXPO/XMP memory profiles, and run a consecutive 12-hour AIDA64 CPU stability loop paired with a 12-hour 3DMark TimeSpy / FurMark GPU thermal load burn-in. You receive a verified thermal certificate and FPS telemetry chart inside your package."
395:   },
396:   {
397:     id: "faq-warranty",
398:     question: "How do warranty claims and RMA replacements work across your Islamabad, Lahore, and Karachi hubs?",
399:     answer: "You can verify your coverage instantly on our Contact page using our Serial Number Checker. If hardware issues arise, simply bring your component to any of our 3 experience centers in Islamabad (Blue Area), Lahore (Gulberg), or Karachi (Clifton) for same-day triage, or ship it to us via insured courier. Our direct distributor integration with ASUS, MSI, AMD, Intel, and Corsair means you bypass months of overseas RMA turnaround for local replacements within 3 to 5 business days."
400:   },
401:   {
402:     id: "faq-returns",
403:     question: "What is your return and exchange policy for opened vs. sealed hardware components?",
404:     answer: "TechVault offers a 7-day hassle-free return or exchange window on all brand-new, factory-sealed components with intact serial barcode seals. If any component arrives dead-on-arrival (DOA) or damaged in transit, report it to our RMA desk within 48 hours for immediate advance replacement before the courier retrieves the original item."
405:   },
406:   {
407:     id: "faq-authenticity",
408:     question: "How does TechVault guarantee 100% component authenticity and distributor warranty seals?",
409:     answer: "Yes, 100%. TechVault sources directly from authorized official distributor channels across Pakistan (ASUS, MSI, AMD, Intel, Corsair, Razer, and Samsung). Every single component ships with original manufacturer serial hologram seals intact and official local distributor warranty cards registered in our national serial database."
410:   }
411: ];
412: 
413: // Verified Serial Numbers Database (For Warranty Lookup feature in pages/contact.html)
414: const WARRANTY_DATABASE = [
415:   {
416:     serialNumber: "SN-RTX4080-991",
417:     product: "NVIDIA GeForce RTX 4080 Super 16GB OC Edition",
418:     category: "Graphics Cards",
419:     purchaseDate: "2024-05-10",
420:     warrantyPeriod: "3 Years Official Distributor Warranty",
421:     warrantyYears: 3,
422:     status: "Active",
423:     expiresOn: "2027-05-09",
424:     distributor: "Authorized Pak Distributor (ASUS/MSI)",
425:     customer: "Saad R. (Islamabad)"
426:   },
427:   {
428:     serialNumber: "SN-KB75-402",
429:     product: "Apex Pro TKL Wireless Mechanical Keyboard (OmniPoint 2.0)",
430:     category: "Peripherals",
431:     purchaseDate: "2024-02-14",
432:     warrantyPeriod: "2 Years Official Distributor Warranty",
433:     warrantyYears: 2,
434:     status: "Active",
435:     expiresOn: "2026-02-13",
436:     distributor: "Direct TechVault Channel Warranty",
437:     customer: "Zain M. (Lahore)"
438:   },
439:   {
440:     serialNumber: "SN-RYZEN7-780",
441:     product: "AMD Ryzen 7 7800X3D 8-Core Desktop Gaming Processor",
442:     category: "Processors",
443:     purchaseDate: "2024-07-22",
444:     warrantyPeriod: "3 Years Official Distributor Warranty",
445:     warrantyYears: 3,
446:     status: "Active",
447:     expiresOn: "2027-07-21",
448:     distributor: "Official AMD Regional Partner",
449:     customer: "Ahmed K. (Karachi)"
450:   },
451:   {
452:     serialNumber: "SN-OLED27-144",
453:     product: "ROG Swift PG27AQDM 27\" 240Hz 0.03ms OLED Gaming Monitor",
454:     category: "Gaming Monitors",
455:     purchaseDate: "2024-03-01",
456:     warrantyPeriod: "3 Years Official Distributor Warranty",
457:     warrantyYears: 3,
458:     status: "Active",
459:     expiresOn: "2027-02-28",
460:     distributor: "Official ASUS Pakistan Channel",
461:     customer: "Daniyal H. (Islamabad)"
462:   },
463:   {
464:     serialNumber: "TV-4080S-89102-PK",
465:     product: "NVIDIA GeForce RTX 4080 Super 16GB OC Edition",
466:     category: "Graphics Cards",
467:     purchaseDate: "2024-04-12",
468:     warrantyPeriod: "3 Years Official Distributor Warranty",
469:     warrantyYears: 3,
470:     status: "Active",
471:     expiresOn: "2027-04-11",
472:     distributor: "Official Local Distributor",
473:     customer: "Saad R."
474:   },
475:   {
476:     serialNumber: "CR-4080S-89102-PK",
477:     product: "NVIDIA GeForce RTX 4080 Super 16GB OC Edition",
478:     category: "Graphics Cards",
479:     purchaseDate: "2024-04-12",
480:     warrantyPeriod: "3 Years Official Distributor Warranty",
481:     warrantyYears: 3,
482:     status: "Active",
483:     expiresOn: "2027-04-11",
484:     distributor: "Official Local Distributor",
485:     customer: "Saad R."
486:   }
487: ];
488: 
489: // University Web Development Project Team Details
490: const PROJECT_TEAM = [
491:   { role: "Member 1 (Current Lead)", contribution: "Shared Design System, Style Architecture, Brand Assets & index.html Homepage Lead" },
492:   { role: "Member 2", contribution: "Component Pages: GPUs (gpus.html) & Processors (processors.html)" },
493:   { role: "Member 3", contribution: "Peripherals (peripherals.html) & Gaming Displays (monitors.html)" },
494:   { role: "Member 4", contribution: "Interactive Custom PC Builder (pc-builder.html) & Cart Checkout Flow" },
495:   { role: "Member 5", contribution: "Brand Story (about.html), Warranty Verification & Support (contact.html)" }
496: ];
``````
</details>

<details><summary>Step 7 (GENERIC) Details</summary>

``````
Created At: 2026-11-30T16:09:31+05:00
Completed At: 2026-11-30T16:09:41+05:00
Created At: 2026-11-30T16:09:31+05:00
Completed At: 2026-11-30T16:09:41+05:00
Showing lines 1-800 of 1630
1: /**
2:  * ==============================================================================
3:  * TechVault - Gaming Gear & PC Parts E-Commerce Platform
4:  * js/main.js - Global Interactive Logic, State Management & Event Handlers
5:  * ==============================================================================
6:  * Tech Stack: Clean Vanilla JavaScript (ES6+), localStorage, zero frameworks.
7:  * Universally reusable across all 15 project pages.
8:  * Author: Member 1 (Frontend Lead)
9:  * ==============================================================================
10:  */
11: 
12: (function () {
13:   'use strict';
14: 
15:   /* -------------------------------------------------------------------------- */
16:   /* 1. GLOBAL STATE & CONSTANTS                                                */
17:   /* -------------------------------------------------------------------------- */
18:   const CART_STORAGE_KEY = 'techvault_cart_v1';
19:   let cart = [];
20: 
21:   // Active filter state for the Homepage product showcase
22:   const productFilterState = {
23:     category: 'all',
24:     searchQuery: '',
25:     sortBy: 'featured'
26:   };
27: 
28:   // Bundle calculator selection state
29:   let bundleSelectedIds = [];
30: 
31:   /* -------------------------------------------------------------------------- */
32:   /* 2. INITIALIZATION ON DOM READY                                             */
33:   /* -------------------------------------------------------------------------- */
34:   document.addEventListener('DOMContentLoaded', () => {
35:     initBrandConfig();
36:     initCart();
37:     initHeaderAndDrawers();
38:     initSearchModal();
39:     initScrollReveal();
40: 
41:     // Homepage-specific feature initializers
42:     if (document.getElementById('hero-slider')) {
43:       initHeroSlider();
44:     }
45:     if (document.getElementById('flash-countdown')) {
46:       initFlashCountdown();
47:     }
48:     if (document.getElementById('products-grid')) {
49:       initProductCatalog();
50:     }
51:     if (document.getElementById('bundle-calculator')) {
52:       initBundleCalculator();
53:     }
54:     if (document.getElementById('newsletter-form')) {
55:       initNewsletterForm();
56:     }
57: 
58:     // Subpage initializers (About / Contact)
59:     if (document.getElementById('milestones-grid') || document.querySelector('.milestone-counter')) {
60:       initMilestoneCounters();
61:     }
62:     if (document.getElementById('branch-selector-wrapper')) {
63:       initBranchSelector();
64:     } else if (document.getElementById('branches-container')) {
65:       renderStoreBranches();
66:     }
67:     if (document.getElementById('support-ticket-form')) {
68:       initSupportTicketForm();
69:     }
70:     if (document.getElementById('warranty-lookup-form')) {
71:       initWarrantyLookup();
72:     }
73:     if (document.getElementById('faq-accordion-list')) {
74:       initFaqAccordion();
75:     }
76:     if (document.getElementById('team-container')) {
77:       renderTeamMembers();
78:     }
79:   });
80: 
81:   /* -------------------------------------------------------------------------- */
82:   /* 3. BRAND SYNCHRONIZATION FROM SITE_CONFIG                                  */
83:   /* -------------------------------------------------------------------------- */
84:   function initBrandConfig() {
85:     if (typeof SITE_CONFIG === 'undefined') return;
86: 
87:     // Synchronize page titles if needed
88:     const brandElements = document.querySelectorAll('.dynamic-brand-name');
89:     brandElements.forEach(el => {
90:       el.textContent = SITE_CONFIG.brandName;
91:     });
92: 
93:     // Update announcement bar text
94:     const announcementEl = document.getElementById('announcement-dynamic-text');
95:     if (announcementEl && SITE_CONFIG.announcementText) {
96:       announcementEl.textContent = SITE_CONFIG.announcementText;
97:     }
98: 
99:     // Update phone & email links
100:     const phoneLinks = document.querySelectorAll('.dynamic-phone-link');
101:     phoneLinks.forEach(link => {
102:       link.href = `tel:${SITE_CONFIG.supportPhone.replace(/[^0-9+]/g, '')}`;
103:       link.textContent = SITE_CONFIG.supportPhone;
104:     });
105: 
106:     const emailLinks = document.querySelectorAll('.dynamic-email-link');
107:     emailLinks.forEach(link => {
108:       link.href = `mailto:${SITE_CONFIG.supportEmail}`;
109:       link.textContent = SITE_CONFIG.supportEmail;
110:     });
111:   }
112: 
113:   /* -------------------------------------------------------------------------- */
114:   /* 4. CART LOGIC (LOCALSTORAGE BACKED)                                        */
115:   /* -------------------------------------------------------------------------- */
116:   function initCart() {
117:     try {
118:       const stored = localStorage.getItem(CART_STORAGE_KEY) || localStorage.getItem('corerig_cart_v1');
119:       cart = stored ? JSON.parse(stored) : [];
120:     } catch (e) {
121:       console.warn('LocalStorage unavailable, defaulting to in-memory cart', e);
122:       cart = [];
123:     }
124:     updateCartUI();
125:   }
126: 
127:   function saveCart() {
128:     try {
129:       localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
130:     } catch (e) {
131:       console.warn('Could not save cart to localStorage', e);
132:     }
133:     updateCartUI();
134:   }
135: 
136:   function getProductById(id) {
137:     if (typeof PRODUCTS === 'undefined') return null;
138:     return PRODUCTS.find(p => p.id === Number(id));
139:   }
140: 
141:   function addToCart(productId, quantity = 1, options = {}) {
142:     const product = getProductById(productId);
143:     if (!product) {
144:       console.error('Product not found with id:', productId);
145:       return;
146:     }
147: 
148:     const existingIndex = cart.findIndex(item => item.id === product.id);
149:     if (existingIndex > -1) {
150:       cart[existingIndex].qty += quantity;
151:     } else {
152:       cart.push({
153:         id: product.id,
154:         name: product.name,
155:         price: product.price,
156:         image: product.image,
157:         category: product.categoryLabel || product.category,
158:         qty: quantity
159:       });
160:     }
161: 
162:     saveCart();
163:     triggerBadgeBump();
164: 
165:     if (!options.silent) {
166:       showToast(`Added "${product.name}" to your cart.`, 'success');
167:       openCartDrawer();
168:     }
169:   }
170: 
171:   function updateCartItemQty(productId, delta) {
172:     const itemIndex = cart.findIndex(item => item.id === Number(productId));
173:     if (itemIndex === -1) return;
174: 
175:     cart[itemIndex].qty += delta;
176:     if (cart[itemIndex].qty <= 0) {
177:       const removedName = cart[itemIndex].name;
178:       cart.splice(itemIndex, 1);
179:       showToast(`Removed "${removedName}" from cart.`, 'warning');
180:     }
181: 
182:     saveCart();
183:   }
184: 
185:   function removeFromCart(productId) {
186:     const itemIndex = cart.findIndex(item => item.id === Number(productId));
187:     if (itemIndex > -1) {
188:       const removedName = cart[itemIndex].name;
189:       cart.splice(itemIndex, 1);
190:       saveCart();
191:       showToast(`Removed "${removedName}" from cart.`, 'warning');
192:     }
193:   }
194: 
195:   function clearCart() {
196:     if (cart.length === 0) return;
197:     cart = [];
198:     saveCart();
199:     showToast('Your shopping cart has been cleared.', 'info');
200:   }
201: 
202:   function calculateCartTotals() {
203:     const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
204:     const subtotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
205:     const threshold = (typeof SITE_CONFIG !== 'undefined' && SITE_CONFIG.freeShippingThreshold) ? SITE_CONFIG.freeShippingThreshold : 25000;
206:     const remainingForFreeShipping = Math.max(0, threshold - subtotal);
207:     const progressPercent = Math.min(100, Math.round((subtotal / threshold) * 100));
208: 
209:     return { totalCount, subtotal, remainingForFreeShipping, progressPercent, threshold };
210:   }
211: 
212:   function updateCartUI() {
213:     const { totalCount, subtotal, remainingForFreeShipping, progressPercent } = calculateCartTotals();
214: 
215:     // 1. Update Cart Badges across the document
216:     const badgeElements = document.querySelectorAll('.cart-count-badge');
217:     badgeElements.forEach(badge => {
218:       badge.textContent = totalCount;
219:       badge.style.display = totalCount > 0 ? 'flex' : 'none';
220:     });
221: 
222:     // 2. Update Cart Drawer Body & Empty States
223:     const cartItemsContainer = document.getElementById('cart-drawer-items');
224:     const cartEmptyState = document.getElementById('cart-drawer-empty');
225:     const cartFooter = document.getElementById('cart-drawer-footer');
226:     const cartSubtotalEl = document.getElementById('cart-drawer-subtotal');
227:     const shippingTextEl = document.getElementById('shipping-meter-status');
228:     const shippingBarEl = document.getElementById('shipping-meter-bar');
229: 
230:     if (!cartItemsContainer) return;
231: 
232:     if (cart.length === 0) {
233:       cartItemsContainer.innerHTML = '';
234:       if (cartEmptyState) cartEmptyState.style.display = 'flex';
235:       if (cartFooter) cartFooter.style.display = 'none';
236:       if (shippingBarEl) shippingBarEl.style.width = '0%';
237:       if (shippingTextEl) shippingTextEl.innerHTML = `Add <strong>${formatCurrency(SITE_CONFIG.freeShippingThreshold || 25000)}</strong> for Free Express Delivery!`;
238:       return;
239:     }
240: 
241:     if (cartEmptyState) cartEmptyState.style.display = 'none';
242:     if (cartFooter) cartFooter.style.display = 'block';
243: 
244:     if (cartSubtotalEl) {
245:       cartSubtotalEl.textContent = formatCurrency(subtotal);
246:     }
247: 
248:     // Shipping meter calculation
249:     if (shippingBarEl && shippingTextEl) {
250:       shippingBarEl.style.width = `${progressPercent}%`;
251:       if (remainingForFreeShipping <= 0) {
252:         shippingTextEl.innerHTML = `<span style="color: var(--color-success); font-weight: 700;">🎉 Congratulations! You qualify for Free Express Shipping!</span>`;
253:         shippingBarEl.style.backgroundColor = 'var(--color-success)';
254:       } else {
255:         shippingTextEl.innerHTML = `Add <strong>${formatCurrency(remainingForFreeShipping)}</strong> more to get <strong>Free Express Shipping</strong>`;
256:         shippingBarEl.style.backgroundColor = 'var(--primary-color)';
257:       }
258:     }
259: 
260:     // Render Items
261:     cartItemsContainer.innerHTML = cart.map(item => `
262:       <div class="cart-item" data-product-id="${item.id}">
263:         <img src="${item.image}" alt="${escapeHtml(item.name)}" class="cart-item-image" loading="lazy">
264:         <div class="cart-item-details">
265:           <div class="cart-item-title">${escapeHtml(item.name)}</div>
266:           <div class="cart-item-price">${formatCurrency(item.price)}</div>
267:           <div class="cart-item-controls">
268:             <div class="qty-counter">
269:               <button type="button" class="qty-btn btn-cart-dec" data-id="${item.id}" aria-label="Decrease quantity">-</button>
270:               <span class="qty-display">${item.qty}</span>
271:               <button type="button" class="qty-btn btn-cart-inc" data-id="${item.id}" aria-label="Increase quantity">+</button>
272:             </div>
273:             <button type="button" class="cart-item-remove btn-cart-del" data-id="${item.id}">Remove</button>
274:           </div>
275:         </div>
276:       </div>
277:     `).join('');
278: 
279:     // Attach row listeners
280:     cartItemsContainer.querySelectorAll('.btn-cart-inc').forEach(btn => {
281:       btn.addEventListener('click', () => updateCartItemQty(btn.getAttribute('data-id'), 1));
282:     });
283:     cartItemsContainer.querySelectorAll('.btn-cart-dec').forEach(btn => {
284:       btn.addEventListener('click', () => updateCartItemQty(btn.getAttribute('data-id'), -1));
285:     });
286:     cartItemsContainer.querySelectorAll('.btn-cart-del').forEach(btn => {
287:       btn.addEventListener('click', () => removeFromCart(btn.getAttribute('data-id')));
288:     });
289:   }
290: 
291:   function triggerBadgeBump() {
292:     const badges = document.querySelectorAll('.cart-count-badge');
293:     badges.forEach(badge => {
294:       badge.classList.remove('bump');
295:       void badge.offsetWidth; // Force DOM reflow
296:       badge.classList.add('bump');
297:     });
298:   }
299: 
300:   /* -------------------------------------------------------------------------- */
301:   /* 5. SLIDE-OVER DRAWERS & SEARCH MODAL                                       */
302:   /* -------------------------------------------------------------------------- */
303:   function initHeaderAndDrawers() {
304:     const cartTriggerBtns = document.querySelectorAll('.cart-trigger-btn');
305:     const cartOverlay = document.getElementById('cart-drawer-overlay');
306:     const cartCloseBtn = document.getElementById('cart-drawer-close');
307:     const cartClearBtn = document.getElementById('cart-drawer-clear');
308:     const checkoutBtn = document.getElementById('cart-drawer-checkout');
309: 
310:     cartTriggerBtns.forEach(btn => {
311:       btn.addEventListener('click', (e) => {
312:         e.preventDefault();
313:         openCartDrawer();
314:       });
315:     });
316: 
317:     if (cartCloseBtn && cartOverlay) {
318:       cartCloseBtn.addEventListener('click', closeCartDrawer);
319:       cartOverlay.addEventListener('click', (e) => {
320:         if (e.target === cartOverlay) closeCartDrawer();
321:       });
322:     }
323: 
324:     if (cartClearBtn) {
325:       cartClearBtn.addEventListener('click', clearCart);
326:     }
327: 
328:     if (checkoutBtn) {
329:       checkoutBtn.addEventListener('click', () => {
330:         if (cart.length === 0) return;
331:         showToast('Proceeding to Checkout... (Academic Demo)', 'success');
332:       });
333:     }
334: 
335:     // Mobile Navigation Drawer
336:     const mobileToggleBtn = document.getElementById('mobile-menu-toggle');
337:     const mobileOverlay = document.getElementById('mobile-drawer-overlay');
338:     const mobileCloseBtn = document.getElementById('mobile-drawer-close');
339: 
340:     if (mobileToggleBtn && mobileOverlay) {
341:       mobileToggleBtn.addEventListener('click', () => {
342:         mobileOverlay.classList.add('is-open');
343:         document.body.style.overflow = 'hidden';
344:       });
345:     }
346: 
347:     if (mobileCloseBtn && mobileOverlay) {
348:       mobileCloseBtn.addEventListener('click', closeMobileDrawer);
349:       mobileOverlay.addEventListener('click', (e) => {
350:         if (e.target === mobileOverlay) closeMobileDrawer();
351:       });
352:     }
353: 
354:     // Global Escape Key Listener
355:     document.addEventListener('keydown', (e) => {
356:       if (e.key === 'Escape') {
357:         closeCartDrawer();
358:         closeMobileDrawer();
359:         closeSearchModal();
360:       }
361:     });
362:   }
363: 
364:   function openCartDrawer() {
365:     const cartOverlay = document.getElementById('cart-drawer-overlay');
366:     if (cartOverlay) {
367:       cartOverlay.classList.add('is-open');
368:       document.body.style.overflow = 'hidden';
369:     }
370:   }
371: 
372:   function closeCartDrawer() {
373:     const cartOverlay = document.getElementById('cart-drawer-overlay');
374:     if (cartOverlay) {
375:       cartOverlay.classList.remove('is-open');
376:       document.body.style.overflow = '';
377:     }
378:   }
379: 
380:   function closeMobileDrawer() {
381:     const mobileOverlay = document.getElementById('mobile-drawer-overlay');
382:     if (mobileOverlay) {
383:       mobileOverlay.classList.remove('is-open');
384:       document.body.style.overflow = '';
385:     }
386:   }
387: 
388:   /* -------------------------------------------------------------------------- */
389:   /* 6. INSTANT SEARCH MODAL                                                    */
390:   /* -------------------------------------------------------------------------- */
391:   function initSearchModal() {
392:     const searchTriggerBtns = document.querySelectorAll('.search-trigger-btn');
393:     const searchOverlay = document.getElementById('search-modal-overlay');
394:     const searchCloseBtn = document.getElementById('search-modal-close');
395:     const searchInput = document.getElementById('global-search-input');
396:     const searchResults = document.getElementById('search-modal-results');
397: 
398:     if (!searchOverlay) return;
399: 
400:     searchTriggerBtns.forEach(btn => {
401:       btn.addEventListener('click', (e) => {
402:         e.preventDefault();
403:         openSearchModal();
404:       });
405:     });
406: 
407:     if (searchCloseBtn) {
408:       searchCloseBtn.addEventListener('click', closeSearchModal);
409:     }
410: 
411:     searchOverlay.addEventListener('click', (e) => {
412:       if (e.target === searchOverlay) closeSearchModal();
413:     });
414: 
415:     if (searchInput && searchResults) {
416:       searchInput.addEventListener('input', (e) => {
417:         const query = e.target.value.trim().toLowerCase();
418:         if (!query) {
419:           searchResults.innerHTML = `<p style="padding: 1.5rem; text-align: center; color: var(--text-muted); font-size: 0.9rem;">Type to search graphics cards, processors, keyboards, and displays...</p>`;
420:           return;
421:         }
422: 
423:         if (typeof PRODUCTS === 'undefined') return;
424: 
425:         const matches = PRODUCTS.filter(p =>
426:           p.name.toLowerCase().includes(query) ||
427:           p.category.toLowerCase().includes(query) ||
428:           p.brand.toLowerCase().includes(query) ||
429:           (p.specs && p.specs.some(s => s.toLowerCase().includes(query)))
430:         );
431: 
432:         if (matches.length === 0) {
433:           searchResults.innerHTML = `
434:             <div style="padding: 2rem; text-align: center; color: var(--text-muted);">
435:               <p>No products found matching "<strong>${escapeHtml(query)}</strong>"</p>
436:             </div>
437:           `;
438:           return;
439:         }
440: 
441:         searchResults.innerHTML = matches.map(p => `
442:           <div class="search-result-item" data-product-id="${p.id}">
443:             <img src="${p.image}" alt="${escapeHtml(p.name)}" class="search-result-thumb">
444:             <div style="flex: 1;">
445:               <div style="font-weight: 600; font-size: 0.9rem; color: var(--text-primary);">${escapeHtml(p.name)}</div>
446:               <div style="font-size: 0.775rem; color: var(--text-muted);">${p.brand} • ${p.categoryLabel}</div>
447:             </div>
448:             <div style="font-weight: 700; color: var(--primary-color); font-size: 0.95rem;">
449:               ${formatCurrency(p.price)}
450:             </div>
451:           </div>
452:         `).join('');
453: 
454:         searchResults.querySelectorAll('.search-result-item').forEach(item => {
455:           item.addEventListener('click', () => {
456:             const pid = item.getAttribute('data-product-id');
457:             addToCart(pid, 1);
458:             closeSearchModal();
459:           });
460:         });
461:       });
462:     }
463:   }
464: 
465:   function openSearchModal() {
466:     const searchOverlay = document.getElementById('search-modal-overlay');
467:     const searchInput = document.getElementById('global-search-input');
468:     if (searchOverlay) {
469:       searchOverlay.classList.add('is-open');
470:       document.body.style.overflow = 'hidden';
471:       if (searchInput) {
472:         setTimeout(() => searchInput.focus(), 100);
473:       }
474:     }
475:   }
476: 
477:   function closeSearchModal() {
478:     const searchOverlay = document.getElementById('search-modal-overlay');
479:     if (searchOverlay) {
480:       searchOverlay.classList.remove('is-open');
481:       document.body.style.overflow = '';
482:     }
483:   }
484: 
485:   /* -------------------------------------------------------------------------- */
486:   /* 7. TOAST NOTIFICATION UTILITY                                              */
487:   /* -------------------------------------------------------------------------- */
488:   function showToast(message, type = 'info', duration = 3200) {
489:     let container = document.getElementById('toast-container');
490:     if (!container) {
491:       container = document.createElement('div');
492:       container.id = 'toast-container';
493:       container.className = 'toast-container';
494:       document.body.appendChild(container);
495:     }
496: 
497:     const toast = document.createElement('div');
498:     toast.className = `toast toast-${type}`;
499: 
500:     let iconSvg = '';
501:     if (type === 'success') {
502:       iconSvg = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="color: #34D399;"><polyline points="20 6 9 17 4 12"/></svg>`;
503:     } else if (type === 'warning') {
504:       iconSvg = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="color: #FBBF24;"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>`;
505:     } else {
506:       iconSvg = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="color: #60A5FA;"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>`;
507:     }
508: 
509:     toast.innerHTML = `
510:       ${iconSvg}
511:       <div style="flex: 1; font-weight: 500;">${message}</div>
512:     `;
513: 
514:     container.appendChild(toast);
515: 
516:     setTimeout(() => {
517:       toast.classList.add('hide');
518:       setTimeout(() => toast.remove(), 300);
519:     }, duration);
520:   }
521: 
522:   // Make showToast accessible globally for other scripts/pages
523:   window.showToast = showToast;
524:   window.addToCart = addToCart;
525: 
526:   /* -------------------------------------------------------------------------- */
527:   /* 8. SCROLL REVEAL (INTERSECTION OBSERVER)                                   */
528:   /* -------------------------------------------------------------------------- */
529:   function initScrollReveal() {
530:     if (!('IntersectionObserver' in window)) {
531:       document.querySelectorAll('.reveal').forEach(el => el.classList.add('is-revealed'));
532:       return;
533:     }
534: 
535:     const observer = new IntersectionObserver((entries, obs) => {
536:       entries.forEach(entry => {
537:         if (entry.isIntersecting) {
538:           entry.target.classList.add('is-revealed');
539:           obs.unobserve(entry.target);
540:         }
541:       });
542:     }, {
543:       root: null,
544:       threshold: 0.12,
545:       rootMargin: '0px 0px -40px 0px'
546:     });
547: 
548:     document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
549:   }
550: 
551:   /* -------------------------------------------------------------------------- */
552:   /* 9. HOMEPAGE: HERO SHOWCASE SLIDER                                          */
553:   /* -------------------------------------------------------------------------- */
554:   function initHeroSlider() {
555:     const slides = document.querySelectorAll('.hero-slide');
556:     const dotsContainer = document.getElementById('hero-dots');
557:     const prevBtn = document.getElementById('hero-prev-btn');
558:     const nextBtn = document.getElementById('hero-next-btn');
559: 
560:     if (!slides.length) return;
561: 
562:     let currentSlide = 0;
563:     let autoPlayTimer = null;
564: 
565:     // Render navigation dots
566:     if (dotsContainer) {
567:       dotsContainer.innerHTML = '';
568:       slides.forEach((_, index) => {
569:         const dot = document.createElement('div');
570:         dot.className = `hero-dot ${index === 0 ? 'active' : ''}`;
571:         dot.setAttribute('aria-label', `Go to slide ${index + 1}`);
572:         dot.addEventListener('click', () => goToSlide(index));
573:         dotsContainer.appendChild(dot);
574:       });
575:     }
576: 
577:     function goToSlide(index) {
578:       slides[currentSlide].classList.remove('active');
579:       const dots = dotsContainer ? dotsContainer.querySelectorAll('.hero-dot') : [];
580:       if (dots[currentSlide]) dots[currentSlide].classList.remove('active');
581: 
582:       currentSlide = (index + slides.length) % slides.length;
583: 
584:       slides[currentSlide].classList.add('active');
585:       if (dots[currentSlide]) dots[currentSlide].classList.add('active');
586: 
587:       resetAutoPlay();
588:     }
589: 
590:     function nextSlide() {
591:       goToSlide(currentSlide + 1);
592:     }
593: 
594:     function prevSlide() {
595:       goToSlide(currentSlide - 1);
596:     }
597: 
598:     if (prevBtn) prevBtn.addEventListener('click', prevSlide);
599:     if (nextBtn) nextBtn.addEventListener('click', nextSlide);
600: 
601:     function startAutoPlay() {
602:       autoPlayTimer = setInterval(nextSlide, 7000);
603:     }
604: 
605:     function resetAutoPlay() {
606:       clearInterval(autoPlayTimer);
607:       startAutoPlay();
608:     }
609: 
610:     startAutoPlay();
611: 
612:     const sliderRoot = document.getElementById('hero-slider');
613:     if (sliderRoot) {
614:       sliderRoot.addEventListener('mouseenter', () => clearInterval(autoPlayTimer));
615:       sliderRoot.addEventListener('mouseleave', startAutoPlay);
616:     }
617:   }
618: 
619:   /* -------------------------------------------------------------------------- */
620:   /* 10. HOMEPAGE: LIVE FLASH-SALE COUNTDOWN TIMER                              */
621:   /* -------------------------------------------------------------------------- */
622:   function initFlashCountdown() {
623:     const deal = typeof FLASH_DEAL !== 'undefined' ? FLASH_DEAL : {
624:       hoursRemaining: 47,
625:       minutesRemaining: 59,
626:       secondsRemaining: 45
627:     };
628: 
629:     let totalSeconds = (deal.hoursRemaining * 3600) + (deal.minutesRemaining * 60) + deal.secondsRemaining;
630: 
631:     const hoursEl = document.getElementById('timer-hours');
632:     const minutesEl = document.getElementById('timer-minutes');
633:     const secondsEl = document.getElementById('timer-seconds');
634:     const dealAddToCartBtn = document.getElementById('flash-deal-add-cart');
635: 
636:     function updateTimer() {
637:       if (totalSeconds <= 0) {
638:         if (hoursEl) hoursEl.textContent = '00';
639:         if (minutesEl) minutesEl.textContent = '00';
640:         if (secondsEl) secondsEl.textContent = '00';
641:         return;
642:       }
643: 
644:       totalSeconds--;
645: 
646:       const hours = Math.floor(totalSeconds / 3600);
647:       const minutes = Math.floor((totalSeconds % 3600) / 60);
648:       const seconds = totalSeconds % 60;
649: 
650:       if (hoursEl) hoursEl.textContent = String(hours).padStart(2, '0');
651:       if (minutesEl) minutesEl.textContent = String(minutes).padStart(2, '0');
652:       if (secondsEl) secondsEl.textContent = String(seconds).padStart(2, '0');
653:     }
654: 
655:     updateTimer();
656:     setInterval(updateTimer, 1000);
657: 
658:     if (dealAddToCartBtn && deal.productId) {
659:       dealAddToCartBtn.addEventListener('click', () => {
660:         addToCart(deal.productId, 1);
661:       });
662:     }
663:   }
664: 
665:   /* -------------------------------------------------------------------------- */
666:   /* 11. HOMEPAGE: DYNAMIC PRODUCT CATALOG (RENDER & FILTER)                    */
667:   /* -------------------------------------------------------------------------- */
668:   function initProductCatalog() {
669:     const productsGrid = document.getElementById('products-grid');
670:     const emptyState = document.getElementById('products-empty-state');
671:     const categoryPills = document.querySelectorAll('.filter-pill');
672:     const searchInput = document.getElementById('product-filter-search');
673:     const sortSelect = document.getElementById('product-filter-sort');
674:     const resetFilterBtn = document.getElementById('reset-filters-btn');
675: 
676:     if (!productsGrid || typeof PRODUCTS === 'undefined') return;
677: 
678:     // Filter pill click listener
679:     categoryPills.forEach(pill => {
680:       pill.addEventListener('click', () => {
681:         categoryPills.forEach(p => p.classList.remove('active'));
682:         pill.classList.add('active');
683:         productFilterState.category = pill.getAttribute('data-category');
684:         renderProductList();
685:       });
686:     });
687: 
688:     // Search input listener (debounced)
689:     if (searchInput) {
690:       let debounceTimeout = null;
691:       searchInput.addEventListener('input', (e) => {
692:         clearTimeout(debounceTimeout);
693:         debounceTimeout = setTimeout(() => {
694:           productFilterState.searchQuery = e.target.value.trim().toLowerCase();
695:           renderProductList();
696:         }, 150);
697:       });
698:     }
699: 
700:     // Sort dropdown change listener
701:     if (sortSelect) {
702:       sortSelect.addEventListener('change', (e) => {
703:         productFilterState.sortBy = e.target.value;
704:         renderProductList();
705:       });
706:     }
707: 
708:     // Reset filters button listener
709:     if (resetFilterBtn) {
710:       resetFilterBtn.addEventListener('click', () => {
711:         productFilterState.category = 'all';
712:         productFilterState.searchQuery = '';
713:         productFilterState.sortBy = 'featured';
714: 
715:         categoryPills.forEach(p => p.classList.remove('active'));
716:         const allPill = document.querySelector('.filter-pill[data-category="all"]');
717:         if (allPill) allPill.classList.add('active');
718: 
719:         if (searchInput) searchInput.value = '';
720:         if (sortSelect) sortSelect.value = 'featured';
721: 
722:         renderProductList();
723:       });
724:     }
725: 
726:     // Initial render
727:     renderProductList();
728: 
729:     function renderProductList() {
730:       let filtered = [...PRODUCTS];
731: 
732:       // 1. Filter by category
733:       if (productFilterState.category !== 'all') {
734:         filtered = filtered.filter(p => p.category === productFilterState.category);
735:       }
736: 
737:       // 2. Filter by search query
738:       if (productFilterState.searchQuery) {
739:         const query = productFilterState.searchQuery;
740:         filtered = filtered.filter(p =>
741:           p.name.toLowerCase().includes(query) ||
742:           p.brand.toLowerCase().includes(query) ||
743:           p.categoryLabel.toLowerCase().includes(query) ||
744:           (p.specs && p.specs.some(s => s.toLowerCase().includes(query)))
745:         );
746:       }
747: 
748:       // 3. Sort products
749:       if (productFilterState.sortBy === 'price-low') {
750:         filtered.sort((a, b) => a.price - b.price);
751:       } else if (productFilterState.sortBy === 'price-high') {
752:         filtered.sort((a, b) => b.price - a.price);
753:       } else if (productFilterState.sortBy === 'rating') {
754:         filtered.sort((a, b) => b.rating - a.rating);
755:       }
756: 
757:       // 4. Handle Empty State
758:       if (filtered.length === 0) {
759:         productsGrid.innerHTML = '';
760:         if (emptyState) emptyState.style.display = 'block';
761:         return;
762:       }
763: 
764:       if (emptyState) emptyState.style.display = 'none';
765: 
766:       // 5. Generate Product Cards
767:       productsGrid.innerHTML = filtered.map(product => {
768:         const specsText = product.specs ? product.specs.join(' • ') : '';
769:         const badgeHtml = product.badge ? `<span class="badge badge-${product.badgeType || 'sale'} product-badge-tag">${product.badge}</span>` : '';
770: 
771:         return `
772:           <article class="product-card card-hover" data-id="${product.id}">
773:             <div class="product-thumb-wrapper">
774:               ${badgeHtml}
775:               <img src="${product.image}" alt="${escapeHtml(product.name)}" class="product-img" loading="lazy">
776:               ${specsText ? `<div class="product-quick-specs">${escapeHtml(specsText)}</div>` : ''}
777:             </div>
778:             <div class="product-body">
779:               <span class="product-brand">${escapeHtml(product.brand)}</span>
780:               <h3 class="product-title" title="${escapeHtml(product.name)}">${escapeHtml(product.name)}</h3>
781:               <div class="product-rating-row">
782:                 <div class="stars-container" aria-label="Rated ${product.rating} out of 5 stars">
783:                   ★★★★★
784:                 </div>
785:                 <span class="rating-count">(${product.reviewsCount})</span>
786:               </div>
787:               <div class="product-card-footer">
788:                 <div class="product-price-box">
789:                   <span class="product-price-current">${formatCurrency(product.price)}</span>
790:                   ${product.originalPrice ? `<span class="product-price-orig">${formatCurrency(product.originalPrice)}</span>` : ''}
791:                 </div>
792:                 <button type="button" class="btn btn-primary btn-sm btn-add-cart" data-id="${product.id}" aria-label="Add ${escapeHtml(product.name)} to cart">
793:                   <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
794:                   Add
795:                 </button>
796:               </div>
797:             </div>
798:           </article>
799:         `;
800:       }).join('');
``````
</details>

### Assistant Turn [Step 8 | 2026-11-30T11:09:41Z]

**Tool Calls:**
- `read_file`: `{"Path":"C:\\Users\\Nadeem Iqbal\\Downloads\\TechVault-Website\\TechVault-Website\\css\\style.css","StartLine":801}`
- `read_file`: `{"Path":"C:\\Users\\Nadeem Iqbal\\Downloads\\TechVault-Website\\TechVault-Website\\css\\pages.css","StartLine":801}`
- `read_file`: `{"Path":"C:\\Users\\Nadeem Iqbal\\Downloads\\TechVault-Website\\TechVault-Website\\css\\pages.css","StartLine":1601}`
- `read_file`: `{"Path":"C:\\Users\\Nadeem Iqbal\\Downloads\\TechVault-Website\\TechVault-Website\\js\\main.js","StartLine":801}`
- `read_file`: `{"Path":"C:\\Users\\Nadeem Iqbal\\Downloads\\TechVault-Website\\TechVault-Website\\js\\main.js","StartLine":1601}`
- `read_file`: `{"Path":"C:\\Users\\Nadeem Iqbal\\Downloads\\TechVault-Website\\TechVault-Website\\pages\\product-detail.html"}`
- `read_file`: `{"Path":"C:\\Users\\Nadeem Iqbal\\Downloads\\TechVault-Website\\TechVault-Website\\pages\\compare.html"}`
- `read_file`: `{"Path":"C:\\Users\\Nadeem Iqbal\\Downloads\\TechVault-Website\\TechVault-Website\\pages\\gpus.html"}`

<details><summary>Step 9 (GENERIC) Details</summary>

``````
Created At: 2026-11-30T16:09:45+05:00
Completed At: 2026-11-30T16:09:46+05:00
Created At: 2026-11-30T16:09:45+05:00
Completed At: 2026-11-30T16:09:46+05:00
Showing lines 801-1423 of 1423
801: .cart-item-image {
802:   width: 76px;
803:   height: 76px;
804:   border-radius: var(--radius-md);
805:   border: 1px solid var(--border-light);
806:   object-fit: cover;
807:   background-color: var(--bg-secondary);
808:   flex-shrink: 0;
809: }
810: 
811: .cart-item-details {
812:   flex: 1;
813:   display: flex;
814:   flex-direction: column;
815:   justify-content: space-between;
816: }
817: 
818: .cart-item-title {
819:   font-family: var(--font-heading);
820:   font-size: 0.875rem;
821:   font-weight: 600;
822:   color: var(--text-primary);
823:   line-height: 1.3;
824:   margin-bottom: 0.25rem;
825: }
826: 
827: .cart-item-price {
828:   font-weight: 700;
829:   font-size: 0.9rem;
830:   color: var(--primary-color);
831: }
832: 
833: .cart-item-controls {
834:   display: flex;
835:   align-items: center;
836:   justify-content: space-between;
837:   margin-top: 0.5rem;
838: }
839: 
840: .qty-counter {
841:   display: inline-flex;
842:   align-items: center;
843:   border: 1px solid var(--border-light);
844:   border-radius: var(--radius-sm);
845:   background-color: var(--bg-primary);
846: }
847: 
848: .qty-btn {
849:   width: 28px;
850:   height: 28px;
851:   display: flex;
852:   align-items: center;
853:   justify-content: center;
854:   font-size: 0.9rem;
855:   color: var(--text-secondary);
856:   transition: background var(--transition-fast);
857: }
858: 
859: .qty-btn:hover {
860:   background-color: var(--bg-secondary);
861:   color: var(--text-primary);
862: }
863: 
864: .qty-display {
865:   width: 32px;
866:   text-align: center;
867:   font-size: 0.825rem;
868:   font-weight: 600;
869:   color: var(--text-primary);
870: }
871: 
872: .cart-item-remove {
873:   color: var(--text-muted);
874:   font-size: 0.775rem;
875:   transition: color var(--transition-fast);
876:   padding: 0.25rem;
877: }
878: 
879: .cart-item-remove:hover {
880:   color: var(--color-danger);
881: }
882: 
883: /* Cart Footer */
884: .cart-drawer-footer {
885:   padding: 1.25rem 1.5rem;
886:   border-top: 1px solid var(--border-light);
887:   background-color: var(--bg-surface);
888: }
889: 
890: .cart-subtotal-row {
891:   display: flex;
892:   align-items: center;
893:   justify-content: space-between;
894:   margin-bottom: 0.35rem;
895:   font-size: 0.95rem;
896: }
897: 
898: .cart-subtotal-amount {
899:   font-weight: 700;
900:   font-size: 1.2rem;
901:   color: var(--text-primary);
902: }
903: 
904: .cart-footer-note {
905:   font-size: 0.775rem;
906:   color: var(--text-muted);
907:   margin-bottom: 1rem;
908: }
909: 
910: /* -------------------------------------------------------------------------- */
911: /* 11. MOBILE NAVIGATION DRAWER                                               */
912: /* -------------------------------------------------------------------------- */
913: .mobile-drawer-overlay {
914:   position: fixed;
915:   inset: 0;
916:   background-color: rgba(15, 23, 42, 0.45);
917:   backdrop-filter: blur(3px);
918:   -webkit-backdrop-filter: blur(3px);
919:   z-index: 200;
920:   opacity: 0;
921:   visibility: hidden;
922:   transition: opacity var(--transition-normal), visibility var(--transition-normal);
923: }
924: 
925: .mobile-drawer-overlay.is-open {
926:   opacity: 1;
927:   visibility: visible;
928: }
929: 
930: .mobile-drawer {
931:   position: fixed;
932:   top: 0;
933:   left: 0;
934:   bottom: 0;
935:   width: 100%;
936:   max-width: 320px;
937:   background-color: var(--bg-surface);
938:   box-shadow: var(--shadow-xl);
939:   z-index: 210;
940:   display: flex;
941:   flex-direction: column;
942:   transform: translateX(-100%);
943:   transition: transform var(--transition-slow);
944: }
945: 
946: .mobile-drawer-overlay.is-open .mobile-drawer {
947:   transform: translateX(0);
948: }
949: 
950: .mobile-drawer-header {
951:   padding: 1.25rem;
952:   border-bottom: 1px solid var(--border-light);
953:   display: flex;
954:   align-items: center;
955:   justify-content: space-between;
956: }
957: 
958: .mobile-drawer-nav {
959:   flex: 1;
960:   overflow-y: auto;
961:   padding: 1rem 0;
962: }
963: 
964: .mobile-nav-link {
965:   display: flex;
966:   align-items: center;
967:   justify-content: space-between;
968:   padding: 0.85rem 1.5rem;
969:   font-family: var(--font-heading);
970:   font-size: 1rem;
971:   font-weight: 600;
972:   color: var(--text-primary);
973:   border-left: 3px solid transparent;
974:   transition: all var(--transition-fast);
975: }
976: 
977: .mobile-nav-link:hover,
978: .mobile-nav-link.active {
979:   background-color: var(--bg-secondary);
980:   color: var(--primary-color);
981:   border-left-color: var(--primary-color);
982: }
983: 
984: .mobile-sublinks {
985:   background-color: var(--bg-secondary);
986:   padding: 0.5rem 0 0.5rem 2rem;
987: }
988: 
989: .mobile-sublink {
990:   display: block;
991:   padding: 0.5rem 1rem;
992:   font-size: 0.875rem;
993:   color: var(--text-secondary);
994: }
995: 
996: .mobile-sublink:hover {
997:   color: var(--primary-color);
998: }
999: 
1000: .mobile-drawer-footer {
1001:   padding: 1.25rem;
1002:   border-top: 1px solid var(--border-light);
1003:   background-color: var(--bg-secondary);
1004: }
1005: 
1006: /* -------------------------------------------------------------------------- */
1007: /* 12. SEARCH MODAL DIALOG                                                    */
1008: /* -------------------------------------------------------------------------- */
1009: .search-modal-overlay {
1010:   position: fixed;
1011:   inset: 0;
1012:   background-color: rgba(15, 23, 42, 0.5);
1013:   backdrop-filter: blur(4px);
1014:   -webkit-backdrop-filter: blur(4px);
1015:   z-index: 300;
1016:   display: flex;
1017:   align-items: flex-start;
1018:   justify-content: center;
1019:   padding-top: 10vh;
1020:   opacity: 0;
1021:   visibility: hidden;
1022:   transition: all var(--transition-normal);
1023: }
1024: 
1025: .search-modal-overlay.is-open {
1026:   opacity: 1;
1027:   visibility: visible;
1028: }
1029: 
1030: .search-modal {
1031:   width: 100%;
1032:   max-width: 620px;
1033:   background-color: var(--bg-surface);
1034:   border-radius: var(--radius-lg);
1035:   box-shadow: var(--shadow-xl);
1036:   border: 1px solid var(--border-light);
1037:   overflow: hidden;
1038:   transform: translateY(-20px);
1039:   transition: transform var(--transition-normal);
1040: }
1041: 
1042: .search-modal-overlay.is-open .search-modal {
1043:   transform: translateY(0);
1044: }
1045: 
1046: .search-input-wrapper {
1047:   display: flex;
1048:   align-items: center;
1049:   padding: 1rem 1.25rem;
1050:   border-bottom: 1px solid var(--border-light);
1051:   gap: 0.75rem;
1052: }
1053: 
1054: .search-input-wrapper input {
1055:   flex: 1;
1056:   font-size: 1.1rem;
1057:   color: var(--text-primary);
1058: }
1059: 
1060: .search-results-container {
1061:   max-height: 380px;
1062:   overflow-y: auto;
1063:   padding: 0.75rem;
1064: }
1065: 
1066: .search-result-item {
1067:   display: flex;
1068:   align-items: center;
1069:   gap: 1rem;
1070:   padding: 0.75rem;
1071:   border-radius: var(--radius-md);
1072:   transition: background-color var(--transition-fast);
1073:   cursor: pointer;
1074: }
1075: 
1076: .search-result-item:hover {
1077:   background-color: var(--bg-secondary);
1078: }
1079: 
1080: .search-result-thumb {
1081:   width: 48px;
1082:   height: 48px;
1083:   border-radius: var(--radius-sm);
1084:   object-fit: cover;
1085:   border: 1px solid var(--border-light);
1086: }
1087: 
1088: /* -------------------------------------------------------------------------- */
1089: /* 13. SHARED 4-COLUMN SHOPIFY-STYLE FOOTER                                   */
1090: /* -------------------------------------------------------------------------- */
1091: .site-footer {
1092:   background-color: #0B1120;
1093:   color: #94A3B8;
1094:   border-top: 1px solid #1E293B;
1095:   margin-top: auto;
1096:   padding-top: 4.5rem;
1097: }
1098: 
1099: .footer-top {
1100:   display: grid;
1101:   grid-template-columns: 1.5fr 1fr 1fr 1.2fr;
1102:   gap: 3rem;
1103:   padding-bottom: 3.5rem;
1104: }
1105: 
1106: /* Footer Brand Logo & Fallback */
1107: .footer-brand-logo {
1108:   display: inline-flex;
1109:   align-items: center;
1110:   gap: 0.75rem;
1111:   text-decoration: none;
1112:   margin-bottom: 0.5rem;
1113: }
1114: 
1115: .footer-logo-image {
1116:   height: 38px;
1117:   width: auto;
1118:   max-width: 170px;
1119:   object-fit: contain;
1120:   transition: opacity var(--transition-fast), transform var(--transition-fast);
1121: }
1122: 
1123: .footer-logo-image:hover {
1124:   opacity: 0.9;
1125:   transform: translateY(-1px);
1126: }
1127: 
1128: .footer-logo-image:not([style*="display: none"]) ~ .footer-brand-fallback {
1129:   display: none;
1130: }
1131: 
1132: .footer-brand-fallback {
1133:   font-family: var(--font-heading);
1134:   font-weight: 800;
1135:   font-size: 1.45rem;
1136:   line-height: 1.1;
1137:   letter-spacing: -0.03em;
1138:   color: #FFFFFF;
1139: }
1140: 
1141: .footer-brand-fallback span {
1142:   color: var(--primary-color);
1143: }
1144: 
1145: .footer-brand p {
1146:   color: #94A3B8;
1147:   font-size: 0.9rem;
1148:   margin: 1rem 0 1.5rem 0;
1149:   line-height: 1.6;
1150: }
1151: 
1152: .footer-contact-item {
1153:   display: flex;
1154:   align-items: center;
1155:   gap: 0.5rem;
1156:   font-size: 0.85rem;
1157:   color: #CBD5E1;
1158:   margin-bottom: 0.5rem;
1159: }
1160: 
1161: .footer-socials {
1162:   display: flex;
1163:   align-items: center;
1164:   gap: 0.75rem;
1165:   margin-top: 1.25rem;
1166: }
1167: 
1168: .social-icon-btn {
1169:   width: 36px;
1170:   height: 36px;
1171:   border-radius: var(--radius-full);
1172:   background-color: #1E293B;
1173:   color: #CBD5E1;
1174:   display: inline-flex;
1175:   align-items: center;
1176:   justify-content: center;
1177:   transition: all var(--transition-fast);
1178: }
1179: 
1180: .social-icon-btn:hover {
1181:   background-color: var(--primary-color);
1182:   color: #FFFFFF;
1183:   transform: translateY(-2px);
1184: }
1185: 
1186: .footer-col-title {
1187:   font-family: var(--font-heading);
1188:   font-size: 1rem;
1189:   font-weight: 700;
1190:   color: #FFFFFF;
1191:   margin-bottom: 1.25rem;
1192:   letter-spacing: -0.01em;
1193: }
1194: 
1195: .footer-links {
1196:   display: flex;
1197:   flex-direction: column;
1198:   gap: 0.65rem;
1199: }
1200: 
1201: .footer-link {
1202:   font-size: 0.875rem;
1203:   color: #94A3B8;
1204:   transition: color var(--transition-fast);
1205:   display: inline-flex;
1206:   align-items: center;
1207:   gap: 0.4rem;
1208: }
1209: 
1210: .footer-link:hover {
1211:   color: #FFFFFF;
1212:   padding-left: 2px;
1213: }
1214: 
1215: .footer-newsletter p {
1216:   font-size: 0.875rem;
1217:   color: #94A3B8;
1218:   margin-bottom: 1rem;
1219: }
1220: 
1221: .footer-payment-badges {
1222:   margin-top: 1.5rem;
1223: }
1224: 
1225: .payment-label {
1226:   font-size: 0.75rem;
1227:   text-transform: uppercase;
1228:   color: #64748B;
1229:   letter-spacing: 0.05em;
1230:   margin-bottom: 0.5rem;
1231:   display: block;
1232: }
1233: 
1234: .payment-badge-row {
1235:   display: flex;
1236:   align-items: center;
1237:   gap: 0.5rem;
1238:   flex-wrap: wrap;
1239: }
1240: 
1241: .payment-chip {
1242:   background-color: #1E293B;
1243:   color: #E2E8F0;
1244:   font-size: 0.75rem;
1245:   font-weight: 600;
1246:   padding: 0.3rem 0.65rem;
1247:   border-radius: var(--radius-xs);
1248:   border: 1px solid #334155;
1249: }
1250: 
1251: .footer-bottom {
1252:   border-top: 1px solid #1E293B;
1253:   padding: 1.75rem 0;
1254:   font-size: 0.825rem;
1255: }
1256: 
1257: .footer-bottom .container {
1258:   display: flex;
1259:   align-items: center;
1260:   justify-content: space-between;
1261:   flex-wrap: wrap;
1262:   gap: 1rem;
1263: }
1264: 
1265: .footer-disclosure {
1266:   color: #64748B;
1267:   font-size: 0.8rem;
1268:   font-style: italic;
1269: }
1270: 
1271: .footer-credit {
1272:   color: #94A3B8;
1273: }
1274: 
1275: .footer-credit span {
1276:   color: #60A5FA;
1277: }
1278: 
1279: /* -------------------------------------------------------------------------- */
1280: /* 14. TOAST NOTIFICATION SYSTEM                                              */
1281: /* -------------------------------------------------------------------------- */
1282: .toast-container {
1283:   position: fixed;
1284:   bottom: 24px;
1285:   right: 24px;
1286:   z-index: 1000;
1287:   display: flex;
1288:   flex-direction: column;
1289:   gap: 0.75rem;
1290:   pointer-events: none;
1291: }
1292: 
1293: .toast {
1294:   pointer-events: auto;
1295:   min-width: 300px;
1296:   max-width: 420px;
1297:   background-color: #0F172A;
1298:   color: #FFFFFF;
1299:   padding: 0.85rem 1.25rem;
1300:   border-radius: var(--radius-md);
1301:   box-shadow: var(--shadow-xl);
1302:   display: flex;
1303:   align-items: center;
1304:   gap: 0.75rem;
1305:   font-size: 0.875rem;
1306:   border-left: 4px solid var(--primary-color);
1307:   animation: toastSlideIn 300ms cubic-bezier(0.16, 1, 0.3, 1) forwards;
1308:   transition: all var(--transition-normal);
1309: }
1310: 
1311: .toast.toast-success {
1312:   border-left-color: var(--color-success);
1313: }
1314: 
1315: .toast.toast-warning {
1316:   border-left-color: var(--color-warning);
1317: }
1318: 
1319: .toast.toast-danger {
1320:   border-left-color: var(--color-danger);
1321: }
1322: 
1323: .toast.hide {
1324:   opacity: 0;
1325:   transform: translateY(12px) scale(0.95);
1326: }
1327: 
1328: @keyframes toastSlideIn {
1329:   from {
1330:     opacity: 0;
1331:     transform: translateY(20px) scale(0.9);
1332:   }
1333:   to {
1334:     opacity: 1;
1335:     transform: translateY(0) scale(1);
1336:   }
1337: }
1338: 
1339: /* -------------------------------------------------------------------------- */
1340: /* 15. MICRO-INTERACTIONS & SCROLL REVEAL ANIMATIONS                          */
1341: /* -------------------------------------------------------------------------- */
1342: .card-hover {
1343:   transition: transform var(--transition-normal), box-shadow var(--transition-normal), border-color var(--transition-normal);
1344: }
1345: 
1346: .card-hover:hover {
1347:   transform: translateY(-4px);
1348:   box-shadow: var(--shadow-lg);
1349:   border-color: var(--border-medium);
1350: }
1351: 
1352: .reveal {
1353:   opacity: 0;
1354:   transform: translateY(24px);
1355:   transition: opacity 600ms cubic-bezier(0.16, 1, 0.3, 1), transform 600ms cubic-bezier(0.16, 1, 0.3, 1);
1356:   will-change: opacity, transform;
1357: }
1358: 
1359: .reveal.is-revealed {
1360:   opacity: 1;
1361:   transform: translateY(0);
1362: }
1363: 
1364: /* -------------------------------------------------------------------------- */
1365: /* 16. RESPONSIVE BREAKPOINTS                                                 */
1366: /* -------------------------------------------------------------------------- */
1367: @media (max-width: 1024px) {
1368:   .nav-menu {
1369:     display: none;
1370:   }
1371:   
1372:   .mobile-menu-toggle {
1373:     display: inline-flex;
1374:   }
1375:   
1376:   .footer-top {
1377:     grid-template-columns: 1fr 1fr;
1378:     gap: 2.5rem;
1379:   }
1380: }
1381: 
1382: @media (max-width: 768px) {
1383:   :root {
1384:     --header-height: 64px;
1385:   }
1386: 
1387:   h1 { font-size: 2.1rem; }
1388:   h2 { font-size: 1.65rem; }
1389:   
1390:   .announcement-contact {
1391:     display: none;
1392:   }
1393: 
1394:   .announcement-text {
1395:     font-size: 0.75rem;
1396:   }
1397: 
1398:   .section {
1399:     padding-top: 3.5rem;
1400:     padding-bottom: 3.5rem;
1401:   }
1402: 
1403:   .footer-top {
1404:     grid-template-columns: 1fr;
1405:     gap: 2rem;
1406:   }
1407: 
1408:   .footer-bottom .container {
1409:     flex-direction: column;
1410:     text-align: center;
1411:   }
1412:   
1413:   .toast-container {
1414:     left: 16px;
1415:     right: 16px;
1416:     bottom: 16px;
1417:   }
1418:   
1419:   .toast {
1420:     min-width: 0;
1421:     width: 100%;
1422:   }
1423: }
``````
</details>

<details><summary>Step 10 (GENERIC) Details</summary>

``````
Created At: 2026-11-30T16:09:45+05:00
Completed At: 2026-11-30T16:09:46+05:00
Created At: 2026-11-30T16:09:45+05:00
Completed At: 2026-11-30T16:09:46+05:00
Showing lines 801-1600 of 2021
801: }
802: 
803: .bundle-item-price {
804:   font-family: var(--font-heading);
805:   font-weight: 700;
806:   font-size: 1rem;
807:   color: var(--text-primary);
808:   text-align: right;
809: }
810: 
811: /* Live Bundle Summary Card */
812: .bundle-summary-card {
813:   position: sticky;
814:   top: calc(var(--header-height) + 24px);
815:   background-color: var(--bg-surface);
816:   border: 1px solid var(--border-light);
817:   border-radius: var(--radius-xl);
818:   padding: 2.25rem;
819:   box-shadow: var(--shadow-lg);
820: }
821: 
822: .bundle-summary-header {
823:   padding-bottom: 1.25rem;
824:   border-bottom: 1px solid var(--border-light);
825:   margin-bottom: 1.5rem;
826: }
827: 
828: .bundle-summary-header h3 {
829:   font-size: 1.35rem;
830:   margin-bottom: 0.35rem;
831: }
832: 
833: .bundle-discount-badge {
834:   display: inline-flex;
835:   align-items: center;
836:   gap: 0.35rem;
837:   background-color: #ECFDF5;
838:   color: #059669;
839:   border: 1px solid #A7F3D0;
840:   font-size: 0.75rem;
841:   font-weight: 700;
842:   padding: 0.25rem 0.65rem;
843:   border-radius: var(--radius-full);
844: }
845: 
846: .bundle-calc-row {
847:   display: flex;
848:   align-items: center;
849:   justify-content: space-between;
850:   margin-bottom: 0.85rem;
851:   font-size: 0.925rem;
852:   color: var(--text-secondary);
853: }
854: 
855: .bundle-calc-row.savings-row {
856:   color: var(--color-success);
857:   font-weight: 600;
858: }
859: 
860: .bundle-total-divider {
861:   height: 1px;
862:   background-color: var(--border-light);
863:   margin: 1.25rem 0;
864: }
865: 
866: .bundle-final-total {
867:   display: flex;
868:   align-items: baseline;
869:   justify-content: space-between;
870:   margin-bottom: 1.75rem;
871: }
872: 
873: .bundle-total-label {
874:   font-size: 1.05rem;
875:   font-weight: 700;
876:   color: var(--text-primary);
877: }
878: 
879: .bundle-total-amount {
880:   font-family: var(--font-heading);
881:   font-size: 1.85rem;
882:   font-weight: 800;
883:   color: var(--primary-color);
884: }
885: 
886: /* -------------------------------------------------------------------------- */
887: /* 6. BENCHMARKS & VERIFIED REVIEWS SECTION                                   */
888: /* -------------------------------------------------------------------------- */
889: .reviews-grid {
890:   display: grid;
891:   grid-template-columns: repeat(3, 1fr);
892:   gap: 2rem;
893: }
894: 
895: .review-card {
896:   background-color: var(--bg-surface);
897:   border: 1px solid var(--border-light);
898:   border-radius: var(--radius-lg);
899:   padding: 1.75rem;
900:   display: flex;
901:   flex-direction: column;
902: }
903: 
904: .review-card .stars-container {
905:   margin-bottom: 0.85rem;
906: }
907: 
908: .review-quote {
909:   font-size: 0.925rem;
910:   color: var(--text-secondary);
911:   line-height: 1.6;
912:   margin-bottom: 1.25rem;
913:   flex: 1;
914:   font-style: italic;
915: }
916: 
917: .reviewer-meta {
918:   display: flex;
919:   align-items: center;
920:   gap: 0.75rem;
921:   padding-top: 1rem;
922:   border-top: 1px solid var(--border-light);
923: }
924: 
925: .reviewer-avatar {
926:   width: 40px;
927:   height: 40px;
928:   border-radius: var(--radius-full);
929:   background-color: var(--primary-subtle);
930:   color: var(--primary-color);
931:   font-weight: 700;
932:   display: flex;
933:   align-items: center;
934:   justify-content: center;
935:   font-size: 0.875rem;
936: }
937: 
938: .reviewer-name {
939:   font-size: 0.875rem;
940:   font-weight: 700;
941:   color: var(--text-primary);
942: }
943: 
944: .reviewer-verified {
945:   display: flex;
946:   align-items: center;
947:   gap: 0.25rem;
948:   font-size: 0.75rem;
949:   color: var(--color-success);
950: }
951: 
952: /* -------------------------------------------------------------------------- */
953: /* 7. NEWSLETTER SUBSCRIPTION CARD SECTION                                    */
954: /* -------------------------------------------------------------------------- */
955: .newsletter-card {
956:   background: linear-gradient(135deg, #1E293B 0%, #0F172A 100%);
957:   border-radius: var(--radius-xl);
958:   padding: 3.5rem 3rem;
959:   color: #FFFFFF;
960:   text-align: center;
961:   box-shadow: var(--shadow-xl);
962:   border: 1px solid #334155;
963: }
964: 
965: .newsletter-content {
966:   max-width: 600px;
967:   margin: 0 auto;
968: }
969: 
970: .newsletter-title {
971:   color: #FFFFFF;
972:   font-size: 2.2rem;
973:   margin-bottom: 0.75rem;
974: }
975: 
976: .newsletter-subtitle {
977:   color: #94A3B8;
978:   font-size: 1rem;
979:   margin-bottom: 2rem;
980: }
981: 
982: .newsletter-form {
983:   display: flex;
984:   gap: 0.75rem;
985:   max-width: 480px;
986:   margin: 0 auto;
987:   position: relative;
988: }
989: 
990: .newsletter-input {
991:   flex: 1;
992:   background-color: #0F172A;
993:   border: 1px solid #334155;
994:   border-radius: var(--radius-md);
995:   padding: 0.85rem 1.25rem;
996:   color: #FFFFFF;
997:   font-size: 0.95rem;
998:   transition: border-color var(--transition-fast);
999: }
1000: 
1001: .newsletter-input:focus {
1002:   border-color: #3B82F6;
1003:   outline: none;
1004: }
1005: 
1006: .newsletter-input.error {
1007:   border-color: #EF4444;
1008: }
1009: 
1010: .newsletter-error-msg {
1011:   position: absolute;
1012:   top: 100%;
1013:   left: 0;
1014:   margin-top: 0.5rem;
1015:   font-size: 0.775rem;
1016:   color: #F87171;
1017:   display: none;
1018: }
1019: 
1020: .newsletter-error-msg.show {
1021:   display: block;
1022: }
1023: 
1024: .newsletter-success-box {
1025:   background-color: rgba(16, 185, 129, 0.15);
1026:   border: 1px solid rgba(16, 185, 129, 0.4);
1027:   color: #34D399;
1028:   padding: 1rem 1.5rem;
1029:   border-radius: var(--radius-md);
1030:   margin-top: 1.5rem;
1031:   font-size: 0.925rem;
1032:   display: none;
1033: }
1034: 
1035: .newsletter-success-box.show {
1036:   display: block;
1037:   animation: fadeIn 300ms ease;
1038: }
1039: 
1040: /* -------------------------------------------------------------------------- */
1041: /* 8. SCAFFOLDING FOR ABOUT & CONTACT SUBPAGES                                */
1042: /* -------------------------------------------------------------------------- */
1043: .page-hero {
1044:   background: linear-gradient(180deg, #FFFFFF 0%, #F8FAFC 100%);
1045:   border-bottom: 1px solid var(--border-light);
1046:   padding: 4rem 0 3.5rem 0;
1047:   text-align: center;
1048: }
1049: 
1050: .page-hero-title {
1051:   font-size: 2.75rem;
1052:   margin-bottom: 0.75rem;
1053: }
1054: 
1055: .page-hero-sub {
1056:   font-size: 1.15rem;
1057:   color: var(--text-muted);
1058:   max-width: 640px;
1059:   margin: 0 auto;
1060: }
1061: 
1062: /* Team Grid (About Page) */
1063: .team-grid {
1064:   display: grid;
1065:   grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
1066:   gap: 2rem;
1067:   margin-top: 3rem;
1068: }
1069: 
1070: .team-card {
1071:   background-color: var(--bg-surface);
1072:   border: 1px solid var(--border-light);
1073:   border-radius: var(--radius-lg);
1074:   padding: 2rem;
1075:   text-align: center;
1076: }
1077: 
1078: .team-avatar-box {
1079:   width: 80px;
1080:   height: 80px;
1081:   border-radius: var(--radius-full);
1082:   background-color: var(--primary-subtle);
1083:   color: var(--primary-color);
1084:   font-family: var(--font-heading);
1085:   font-weight: 800;
1086:   font-size: 1.5rem;
1087:   display: flex;
1088:   align-items: center;
1089:   justify-content: center;
1090:   margin: 0 auto 1.25rem auto;
1091:   border: 2px solid var(--primary-border);
1092: }
1093: 
1094: /* Contact Grid & Warranty Tool (Contact Page) */
1095: .contact-grid {
1096:   display: grid;
1097:   grid-template-columns: 1.2fr 1fr;
1098:   gap: 3.5rem;
1099: }
1100: 
1101: .contact-card {
1102:   background-color: var(--bg-surface);
1103:   border: 1px solid var(--border-light);
1104:   border-radius: var(--radius-xl);
1105:   padding: 2.5rem;
1106:   box-shadow: var(--shadow-sm);
1107: }
1108: 
1109: .form-group {
1110:   margin-bottom: 1.25rem;
1111: }
1112: 
1113: .form-label {
1114:   display: block;
1115:   font-size: 0.85rem;
1116:   font-weight: 600;
1117:   color: var(--text-primary);
1118:   margin-bottom: 0.4rem;
1119: }
1120: 
1121: .form-control {
1122:   width: 100%;
1123:   padding: 0.75rem 1rem;
1124:   font-size: 0.925rem;
1125:   border: 1px solid var(--border-light);
1126:   border-radius: var(--radius-md);
1127:   background-color: var(--bg-surface);
1128:   color: var(--text-primary);
1129:   transition: border-color var(--transition-fast);
1130: }
1131: 
1132: .form-control:focus {
1133:   border-color: var(--primary-color);
1134:   box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.12);
1135: }
1136: 
1137: .branches-grid {
1138:   display: grid;
1139:   grid-template-columns: repeat(3, 1fr);
1140:   gap: 2rem;
1141:   margin-top: 3rem;
1142: }
1143: 
1144: .branch-card {
1145:   background-color: var(--bg-surface);
1146:   border: 1px solid var(--border-light);
1147:   border-radius: var(--radius-lg);
1148:   padding: 1.75rem;
1149: }
1150: 
1151: .branch-card h4 {
1152:   margin-bottom: 0.5rem;
1153: }
1154: 
1155: /* Warranty Verification Box */
1156: .warranty-lookup-card {
1157:   background-color: var(--primary-subtle);
1158:   border: 1px solid var(--primary-border);
1159:   border-radius: var(--radius-lg);
1160:   padding: 1.75rem;
1161:   margin-top: 2rem;
1162: }
1163: 
1164: .warranty-result-box {
1165:   margin-top: 1rem;
1166:   padding: 1rem;
1167:   background-color: var(--bg-surface);
1168:   border-radius: var(--radius-md);
1169:   border: 1px solid var(--border-light);
1170:   font-size: 0.875rem;
1171:   display: none;
1172: }
1173: 
1174: .warranty-result-box.show {
1175:   display: block;
1176:   animation: fadeIn 300ms ease;
1177: }
1178: 
1179: @keyframes fadeIn {
1180:   from { opacity: 0; transform: translateY(4px); }
1181:   to { opacity: 1; transform: translateY(0); }
1182: }
1183: 
1184: /* -------------------------------------------------------------------------- */
1185: /* 9. RESPONSIVE MEDIA QUERIES FOR PAGES                                      */
1186: /* -------------------------------------------------------------------------- */
1187: @media (max-width: 1024px) {
1188:   .hero-slide.active {
1189:     grid-template-columns: 1fr;
1190:     gap: 2.5rem;
1191:   }
1192: 
1193:   .products-grid {
1194:     grid-template-columns: repeat(2, 1fr);
1195:   }
1196: 
1197:   .bundle-calculator-grid {
1198:     grid-template-columns: 1fr;
1199:   }
1200: 
1201:   .bundle-summary-card {
1202:     position: static;
1203:   }
1204: 
1205:   .flash-sale-card {
1206:     grid-template-columns: 1fr;
1207:     gap: 2rem;
1208:   }
1209: 
1210:   .trust-grid {
1211:     grid-template-columns: repeat(2, 1fr);
1212:     gap: 1.5rem;
1213:   }
1214: 
1215:   .reviews-grid {
1216:     grid-template-columns: 1fr;
1217:   }
1218: 
1219:   .branches-grid {
1220:     grid-template-columns: 1fr;
1221:   }
1222: 
1223:   .contact-grid {
1224:     grid-template-columns: 1fr;
1225:   }
1226: }
1227: 
1228: @media (max-width: 640px) {
1229:   .hero-title {
1230:     font-size: 2.2rem;
1231:   }
1232: 
1233:   .hero-specs-row {
1234:     flex-wrap: wrap;
1235:     gap: 1.25rem;
1236:   }
1237: 
1238:   .products-grid {
1239:     grid-template-columns: 1fr;
1240:   }
1241: 
1242:   .trust-grid {
1243:     grid-template-columns: 1fr;
1244:   }
1245: 
1246:   .filter-toolbar {
1247:     flex-direction: column;
1248:     align-items: stretch;
1249:   }
1250: 
1251:   .filter-search-box {
1252:     width: 100%;
1253:   }
1254: 
1255:   .newsletter-form {
1256:     flex-direction: column;
1257:   }
1258: 
1259:   .timer-unit {
1260:     min-width: 58px;
1261:     padding: 0.5rem 0.65rem;
1262:   }
1263: 
1264:   .timer-number {
1265:     font-size: 1.4rem;
1266:   }
1267: }
1268: 
1269: /* -------------------------------------------------------------------------- */
1270: /* 10. ABOUT PAGE: EDITORIAL HERO, MILESTONES & BRANCH SELECTOR               */
1271: /* -------------------------------------------------------------------------- */
1272: .editorial-hero {
1273:   background: linear-gradient(180deg, #FFFFFF 0%, #F8FAFC 100%);
1274:   border-bottom: 1px solid var(--border-light);
1275:   padding: 4.5rem 0 3.5rem 0;
1276: }
1277: 
1278: .editorial-hero-grid {
1279:   display: grid;
1280:   grid-template-columns: 1.2fr 1fr;
1281:   gap: 3.5rem;
1282:   align-items: center;
1283: }
1284: 
1285: .editorial-quote-box {
1286:   background-color: var(--bg-surface);
1287:   border: 1px solid var(--border-light);
1288:   border-left: 4px solid var(--primary-color);
1289:   border-radius: var(--radius-lg);
1290:   padding: 2rem;
1291:   box-shadow: var(--shadow-sm);
1292: }
1293: 
1294: .editorial-quote-text {
1295:   font-size: 1.05rem;
1296:   color: var(--text-primary);
1297:   line-height: 1.7;
1298:   font-style: italic;
1299:   margin-bottom: 1rem;
1300: }
1301: 
1302: .editorial-quote-author {
1303:   font-size: 0.85rem;
1304:   font-weight: 600;
1305:   color: var(--text-muted);
1306: }
1307: 
1308: /* Animated Milestone Cards */
1309: .milestones-grid {
1310:   display: grid;
1311:   grid-template-columns: repeat(4, 1fr);
1312:   gap: 1.75rem;
1313:   margin-top: 1rem;
1314: }
1315: 
1316: .milestone-card {
1317:   background-color: var(--bg-surface);
1318:   border: 1px solid var(--border-light);
1319:   border-radius: var(--radius-lg);
1320:   padding: 2rem 1.5rem;
1321:   text-align: center;
1322:   box-shadow: var(--shadow-xs);
1323:   transition: transform var(--transition-normal), box-shadow var(--transition-normal);
1324: }
1325: 
1326: .milestone-card:hover {
1327:   transform: translateY(-4px);
1328:   box-shadow: var(--shadow-md);
1329:   border-color: var(--primary-border);
1330: }
1331: 
1332: .milestone-icon-wrap {
1333:   width: 48px;
1334:   height: 48px;
1335:   margin: 0 auto 1rem auto;
1336:   border-radius: var(--radius-full);
1337:   background-color: var(--primary-subtle);
1338:   color: var(--primary-color);
1339:   display: flex;
1340:   align-items: center;
1341:   justify-content: center;
1342: }
1343: 
1344: .milestone-number {
1345:   font-family: var(--font-heading);
1346:   font-size: 2.35rem;
1347:   font-weight: 800;
1348:   color: var(--text-primary);
1349:   line-height: 1.1;
1350:   margin-bottom: 0.4rem;
1351:   letter-spacing: -0.02em;
1352: }
1353: 
1354: .milestone-label {
1355:   font-size: 0.95rem;
1356:   font-weight: 700;
1357:   color: var(--text-primary);
1358:   margin-bottom: 0.25rem;
1359: }
1360: 
1361: .milestone-sub {
1362:   font-size: 0.8rem;
1363:   color: var(--text-muted);
1364:   line-height: 1.4;
1365: }
1366: 
1367: /* Interactive Branch Selector */
1368: .branch-selector-wrapper {
1369:   margin-top: 2rem;
1370: }
1371: 
1372: .branch-tabs-row {
1373:   display: flex;
1374:   gap: 1rem;
1375:   margin-bottom: 1.75rem;
1376:   flex-wrap: wrap;
1377: }
1378: 
1379: .branch-tab-btn {
1380:   display: flex;
1381:   align-items: center;
1382:   gap: 0.85rem;
1383:   padding: 1rem 1.5rem;
1384:   background-color: var(--bg-surface);
1385:   border: 1.5px solid var(--border-light);
1386:   border-radius: var(--radius-lg);
1387:   cursor: pointer;
1388:   transition: all var(--transition-fast);
1389:   text-align: left;
1390:   flex: 1;
1391:   min-width: 240px;
1392: }
1393: 
1394: .branch-tab-btn:hover {
1395:   border-color: var(--primary-color);
1396:   background-color: var(--bg-secondary);
1397: }
1398: 
1399: .branch-tab-btn.active {
1400:   border-color: var(--primary-color);
1401:   background-color: var(--primary-subtle);
1402:   box-shadow: var(--shadow-sm);
1403: }
1404: 
1405: .tab-city-icon {
1406:   font-size: 1.4rem;
1407: }
1408: 
1409: .tab-text-wrap {
1410:   display: flex;
1411:   flex-direction: column;
1412: }
1413: 
1414: .tab-branch-city {
1415:   font-size: 0.725rem;
1416:   font-weight: 700;
1417:   text-transform: uppercase;
1418:   letter-spacing: 0.05em;
1419:   color: var(--primary-color);
1420: }
1421: 
1422: .tab-branch-name {
1423:   font-size: 0.95rem;
1424:   font-weight: 700;
1425:   color: var(--text-primary);
1426: }
1427: 
1428: .tab-live-pulse {
1429:   width: 8px;
1430:   height: 8px;
1431:   border-radius: 50%;
1432:   background-color: var(--color-success);
1433:   margin-left: auto;
1434:   box-shadow: 0 0 0 2px rgba(16, 185, 129, 0.2);
1435:   animation: pulseGreen 2s infinite;
1436: }
1437: 
1438: .branch-detail-card {
1439:   background-color: var(--bg-surface);
1440:   border: 1px solid var(--border-light);
1441:   border-radius: var(--radius-xl);
1442:   padding: 2.5rem;
1443:   box-shadow: var(--shadow-sm);
1444:   animation: fadeIn 250ms ease;
1445: }
1446: 
1447: .branch-detail-header {
1448:   display: flex;
1449:   justify-content: space-between;
1450:   align-items: flex-start;
1451:   gap: 1.5rem;
1452:   padding-bottom: 1.75rem;
1453:   border-bottom: 1px solid var(--border-light);
1454:   margin-bottom: 1.75rem;
1455:   flex-wrap: wrap;
1456: }
1457: 
1458: .branch-detail-title {
1459:   font-size: 1.5rem;
1460:   margin-bottom: 0.4rem;
1461: }
1462: 
1463: .branch-detail-address {
1464:   display: flex;
1465:   align-items: center;
1466:   gap: 0.5rem;
1467:   font-size: 0.95rem;
1468:   color: var(--text-secondary);
1469: }
1470: 
1471: .live-status-badge {
1472:   display: inline-flex;
1473:   align-items: center;
1474:   gap: 0.5rem;
1475:   padding: 0.5rem 1rem;
1476:   border-radius: var(--radius-full);
1477:   font-size: 0.825rem;
1478:   font-weight: 700;
1479: }
1480: 
1481: .live-status-badge.status-open {
1482:   background-color: var(--color-success-bg);
1483:   color: var(--color-success);
1484:   border: 1px solid var(--color-success-border);
1485: }
1486: 
1487: .live-status-badge.status-closed {
1488:   background-color: var(--color-danger-bg);
1489:   color: var(--color-danger);
1490:   border: 1px solid var(--color-danger-border);
1491: }
1492: 
1493: .pulse-dot {
1494:   width: 8px;
1495:   height: 8px;
1496:   border-radius: 50%;
1497:   background-color: currentColor;
1498:   animation: pulseGreen 1.8s infinite;
1499: }
1500: 
1501: .status-subtext {
1502:   display: block;
1503:   font-size: 0.775rem;
1504:   color: var(--text-muted);
1505:   margin-top: 0.35rem;
1506:   text-align: right;
1507: }
1508: 
1509: .branch-detail-grid {
1510:   display: grid;
1511:   grid-template-columns: 1fr 1.2fr;
1512:   gap: 2.5rem;
1513:   margin-bottom: 2rem;
1514: }
1515: 
1516: .branch-info-item {
1517:   margin-bottom: 1rem;
1518: }
1519: 
1520: .info-label {
1521:   font-size: 0.775rem;
1522:   font-weight: 700;
1523:   text-transform: uppercase;
1524:   letter-spacing: 0.05em;
1525:   color: var(--text-muted);
1526:   margin-bottom: 0.2rem;
1527: }
1528: 
1529: .info-value {
1530:   font-size: 0.95rem;
1531:   color: var(--text-primary);
1532: }
1533: 
1534: .branch-tags-list {
1535:   display: flex;
1536:   flex-wrap: wrap;
1537:   gap: 0.5rem;
1538:   margin-bottom: 1.25rem;
1539: }
1540: 
1541: .branch-feature-pill {
1542:   display: inline-flex;
1543:   align-items: center;
1544:   gap: 0.4rem;
1545:   padding: 0.4rem 0.8rem;
1546:   background-color: var(--bg-secondary);
1547:   border: 1px solid var(--border-light);
1548:   border-radius: var(--radius-full);
1549:   font-size: 0.8rem;
1550:   font-weight: 600;
1551:   color: var(--text-secondary);
1552: }
1553: 
1554: .branch-feature-pill svg {
1555:   color: var(--primary-color);
1556: }
1557: 
1558: .branch-tech-note {
1559:   display: flex;
1560:   align-items: center;
1561:   gap: 0.6rem;
1562:   padding: 0.75rem 1rem;
1563:   background-color: var(--bg-tertiary);
1564:   border-radius: var(--radius-md);
1565:   font-size: 0.825rem;
1566:   color: var(--text-secondary);
1567: }
1568: 
1569: .branch-actions-row {
1570:   display: flex;
1571:   gap: 1rem;
1572:   align-items: center;
1573:   padding-top: 1.5rem;
1574:   border-top: 1px solid var(--border-light);
1575:   flex-wrap: wrap;
1576: }
1577: 
1578: /* Core Values Grid */
1579: .values-grid {
1580:   display: grid;
1581:   grid-template-columns: repeat(3, 1fr);
1582:   gap: 2rem;
1583:   margin-top: 1rem;
1584: }
1585: 
1586: .value-card {
1587:   background-color: var(--bg-surface);
1588:   border: 1px solid var(--border-light);
1589:   border-radius: var(--radius-lg);
1590:   padding: 2.25rem 1.75rem;
1591:   box-shadow: var(--shadow-xs);
1592:   transition: transform var(--transition-normal), box-shadow var(--transition-normal);
1593: }
1594: 
1595: .value-card:hover {
1596:   transform: translateY(-4px);
1597:   box-shadow: var(--shadow-md);
1598: }
1599: 
1600: .value-icon-box {
``````
</details>

<details><summary>Step 11 (GENERIC) Details</summary>

``````
Created At: 2026-11-30T16:09:45+05:00
Completed At: 2026-11-30T16:09:46+05:00
Created At: 2026-11-30T16:09:45+05:00
Completed At: 2026-11-30T16:09:46+05:00
Showing lines 1601-2021 of 2021
1601:   width: 50px;
1602:   height: 50px;
1603:   border-radius: var(--radius-md);
1604:   background-color: var(--primary-subtle);
1605:   color: var(--primary-color);
1606:   display: flex;
1607:   align-items: center;
1608:   justify-content: center;
1609:   margin-bottom: 1.25rem;
1610: }
1611: 
1612: .value-card h3 {
1613:   font-size: 1.15rem;
1614:   margin-bottom: 0.75rem;
1615: }
1616: 
1617: .value-card p {
1618:   font-size: 0.9rem;
1619:   color: var(--text-secondary);
1620:   line-height: 1.6;
1621: }
1622: 
1623: /* -------------------------------------------------------------------------- */
1624: /* 11. CONTACT PAGE: SUPPORT TICKET SYSTEM & ENHANCED WARRANTY & FAQS          */
1625: /* -------------------------------------------------------------------------- */
1626: .contact-layout-grid {
1627:   display: grid;
1628:   grid-template-columns: 1fr 1.35fr;
1629:   gap: 3rem;
1630:   align-items: start;
1631: }
1632: 
1633: .support-channels-card {
1634:   background-color: var(--bg-surface);
1635:   border: 1px solid var(--border-light);
1636:   border-radius: var(--radius-xl);
1637:   padding: 2.25rem;
1638:   box-shadow: var(--shadow-sm);
1639: }
1640: 
1641: .support-channel-item {
1642:   display: flex;
1643:   align-items: flex-start;
1644:   gap: 1rem;
1645:   padding: 1.25rem 0;
1646:   border-bottom: 1px solid var(--border-light);
1647: }
1648: 
1649: .support-channel-item:last-child {
1650:   border-bottom: none;
1651:   padding-bottom: 0;
1652: }
1653: 
1654: .channel-icon-wrap {
1655:   width: 44px;
1656:   height: 44px;
1657:   border-radius: var(--radius-md);
1658:   background-color: var(--primary-subtle);
1659:   color: var(--primary-color);
1660:   display: flex;
1661:   align-items: center;
1662:   justify-content: center;
1663:   flex-shrink: 0;
1664: }
1665: 
1666: .sla-badge {
1667:   display: inline-block;
1668:   font-size: 0.725rem;
1669:   font-weight: 700;
1670:   padding: 0.2rem 0.55rem;
1671:   border-radius: var(--radius-full);
1672:   background-color: var(--bg-tertiary);
1673:   color: var(--primary-color);
1674:   margin-top: 0.35rem;
1675: }
1676: 
1677: /* Form Validation Styles */
1678: .form-control.is-invalid {
1679:   border-color: var(--color-danger) !important;
1680:   background-color: #FEF2F2 !important;
1681:   box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.15) !important;
1682: }
1683: 
1684: .form-control.is-valid {
1685:   border-color: var(--color-success) !important;
1686:   background-color: #F0FDF4 !important;
1687: }
1688: 
1689: .form-error-msg {
1690:   color: var(--color-danger);
1691:   font-size: 0.785rem;
1692:   font-weight: 600;
1693:   margin-top: 0.35rem;
1694:   display: none;
1695: }
1696: 
1697: .form-hint-text {
1698:   font-size: 0.785rem;
1699:   color: var(--text-muted);
1700:   margin-top: 0.3rem;
1701: }
1702: 
1703: /* Ticket Confirmation Card */
1704: .ticket-confirm-content {
1705:   text-align: center;
1706:   padding: 2rem 1rem;
1707: }
1708: 
1709: .ticket-confirm-icon {
1710:   width: 56px;
1711:   height: 56px;
1712:   border-radius: 50%;
1713:   background-color: var(--color-success-bg);
1714:   color: var(--color-success);
1715:   font-size: 1.8rem;
1716:   font-weight: 700;
1717:   display: flex;
1718:   align-items: center;
1719:   justify-content: center;
1720:   margin: 0 auto 1.25rem auto;
1721: }
1722: 
1723: .ticket-summary-table {
1724:   background-color: var(--bg-secondary);
1725:   border: 1px solid var(--border-light);
1726:   border-radius: var(--radius-lg);
1727:   padding: 1.25rem;
1728:   margin: 1.5rem 0;
1729:   text-align: left;
1730: }
1731: 
1732: .summary-row {
1733:   display: flex;
1734:   justify-content: space-between;
1735:   padding: 0.5rem 0;
1736:   border-bottom: 1px solid var(--border-light);
1737:   font-size: 0.875rem;
1738: }
1739: 
1740: .summary-row:last-child {
1741:   border-bottom: none;
1742: }
1743: 
1744: /* Recent Tickets Drawer / Collapsible List */
1745: .recent-tickets-container {
1746:   margin-top: 2rem;
1747:   border-top: 1px solid var(--border-light);
1748:   padding-top: 1.5rem;
1749: }
1750: 
1751: .recent-ticket-item {
1752:   background-color: var(--bg-secondary);
1753:   border: 1px solid var(--border-light);
1754:   border-radius: var(--radius-md);
1755:   padding: 1rem 1.25rem;
1756:   margin-bottom: 0.75rem;
1757: }
1758: 
1759: .recent-ticket-top {
1760:   display: flex;
1761:   justify-content: space-between;
1762:   align-items: center;
1763:   margin-bottom: 0.4rem;
1764: }
1765: 
1766: .ticket-badge-id {
1767:   font-family: monospace;
1768:   font-weight: 700;
1769:   color: var(--primary-color);
1770:   font-size: 0.9rem;
1771: }
1772: 
1773: .ticket-status-pill {
1774:   font-size: 0.7rem;
1775:   font-weight: 700;
1776:   padding: 0.15rem 0.5rem;
1777:   border-radius: var(--radius-full);
1778:   background-color: var(--color-success-bg);
1779:   color: var(--color-success);
1780: }
1781: 
1782: .recent-ticket-desc {
1783:   font-size: 0.85rem;
1784:   color: var(--text-secondary);
1785:   margin: 0.35rem 0;
1786: }
1787: 
1788: .recent-ticket-meta {
1789:   font-size: 0.75rem;
1790:   color: var(--text-muted);
1791: }
1792: 
1793: /* Sample Serial Chips */
1794: .serial-chips-row {
1795:   display: flex;
1796:   flex-wrap: wrap;
1797:   align-items: center;
1798:   gap: 0.4rem;
1799:   margin-top: 0.65rem;
1800: }
1801: 
1802: .serial-chip {
1803:   display: inline-flex;
1804:   align-items: center;
1805:   padding: 0.3rem 0.65rem;
1806:   background-color: var(--bg-surface);
1807:   border: 1px solid var(--primary-border);
1808:   border-radius: var(--radius-full);
1809:   font-family: monospace;
1810:   font-size: 0.775rem;
1811:   color: var(--primary-color);
1812:   font-weight: 600;
1813:   cursor: pointer;
1814:   transition: all var(--transition-fast);
1815: }
1816: 
1817: .serial-chip:hover {
1818:   background-color: var(--primary-color);
1819:   color: #FFFFFF;
1820:   border-color: var(--primary-color);
1821:   transform: translateY(-1px);
1822: }
1823: 
1824: /* Warranty Result Card */
1825: .warranty-result-card {
1826:   padding: 1.5rem;
1827:   border-radius: var(--radius-lg);
1828:   background-color: var(--bg-surface);
1829:   border: 1px solid var(--border-light);
1830: }
1831: 
1832: .warranty-result-card.active-verified {
1833:   border-left: 4px solid var(--color-success);
1834: }
1835: 
1836: .warranty-result-card.not-found {
1837:   border-left: 4px solid var(--color-warning);
1838: }
1839: 
1840: .warranty-card-header {
1841:   display: flex;
1842:   justify-content: space-between;
1843:   align-items: center;
1844:   margin-bottom: 0.75rem;
1845:   flex-wrap: wrap;
1846:   gap: 0.5rem;
1847: }
1848: 
1849: .warranty-status-badge {
1850:   display: inline-flex;
1851:   align-items: center;
1852:   gap: 0.4rem;
1853:   font-size: 0.85rem;
1854:   font-weight: 700;
1855:   color: var(--color-success);
1856: }
1857: 
1858: .warranty-status-badge.status-warning {
1859:   color: var(--color-warning);
1860: }
1861: 
1862: .warranty-days-pill {
1863:   font-size: 0.75rem;
1864:   font-weight: 700;
1865:   padding: 0.25rem 0.65rem;
1866:   border-radius: var(--radius-full);
1867:   background-color: var(--color-success-bg);
1868:   color: var(--color-success);
1869: }
1870: 
1871: .warranty-product-name {
1872:   font-size: 1.15rem;
1873:   color: var(--text-primary);
1874:   margin-bottom: 1rem;
1875: }
1876: 
1877: .warranty-meter-wrapper {
1878:   margin-bottom: 1.25rem;
1879: }
1880: 
1881: .warranty-meter-track {
1882:   height: 8px;
1883:   background-color: var(--bg-tertiary);
1884:   border-radius: var(--radius-full);
1885:   overflow: hidden;
1886:   margin-bottom: 0.4rem;
1887: }
1888: 
1889: .warranty-meter-fill {
1890:   height: 100%;
1891:   background: linear-gradient(90deg, #10B981, #059669);
1892:   border-radius: var(--radius-full);
1893:   transition: width 600ms ease;
1894: }
1895: 
1896: .warranty-meter-labels {
1897:   display: flex;
1898:   justify-content: space-between;
1899:   font-size: 0.775rem;
1900:   color: var(--text-muted);
1901: }
1902: 
1903: .warranty-spec-grid {
1904:   display: grid;
1905:   grid-template-columns: repeat(2, 1fr);
1906:   gap: 0.85rem;
1907:   padding-top: 1rem;
1908:   border-top: 1px solid var(--border-light);
1909:   font-size: 0.85rem;
1910: }
1911: 
1912: .warranty-spec-item {
1913:   display: flex;
1914:   flex-direction: column;
1915: }
1916: 
1917: .spec-label {
1918:   font-size: 0.75rem;
1919:   color: var(--text-muted);
1920:   font-weight: 600;
1921: }
1922: 
1923: .spec-val {
1924:   color: var(--text-primary);
1925:   font-weight: 600;
1926: }
1927: 
1928: /* FAQ Accordion */
1929: .faq-accordion-list {
1930:   display: flex;
1931:   flex-direction: column;
1932:   gap: 0.85rem;
1933:   max-width: 860px;
1934:   margin: 0 auto;
1935: }
1936: 
1937: .faq-accordion-item {
1938:   background-color: var(--bg-surface);
1939:   border: 1px solid var(--border-light);
1940:   border-radius: var(--radius-lg);
1941:   overflow: hidden;
1942:   transition: border-color var(--transition-fast), box-shadow var(--transition-fast);
1943: }
1944: 
1945: .faq-accordion-item.active {
1946:   border-color: var(--primary-border);
1947:   box-shadow: var(--shadow-sm);
1948: }
1949: 
1950: .faq-accordion-trigger {
1951:   width: 100%;
1952:   display: flex;
1953:   justify-content: space-between;
1954:   align-items: center;
1955:   gap: 1rem;
1956:   padding: 1.25rem 1.5rem;
1957:   background: none;
1958:   border: none;
1959:   text-align: left;
1960:   cursor: pointer;
1961:   color: var(--text-primary);
1962:   font-family: var(--font-heading);
1963:   font-size: 1.05rem;
1964:   font-weight: 700;
1965: }
1966: 
1967: .faq-chevron-icon {
1968:   width: 24px;
1969:   height: 24px;
1970:   display: flex;
1971:   align-items: center;
1972:   justify-content: center;
1973:   color: var(--primary-color);
1974:   transition: transform 300ms cubic-bezier(0.4, 0, 0.2, 1);
1975:   flex-shrink: 0;
1976: }
1977: 
1978: .faq-accordion-item.active .faq-chevron-icon {
1979:   transform: rotate(180deg);
1980: }
1981: 
1982: .faq-accordion-panel {
1983:   max-height: 0;
1984:   overflow: hidden;
1985:   transition: max-height 350ms cubic-bezier(0.4, 0, 0.2, 1);
1986: }
1987: 
1988: .faq-panel-inner {
1989:   padding: 0 1.5rem 1.35rem 1.5rem;
1990:   color: var(--text-secondary);
1991:   font-size: 0.925rem;
1992:   line-height: 1.65;
1993:   border-top: 1px solid var(--border-light);
1994:   padding-top: 1rem;
1995: }
1996: 
1997: @keyframes pulseGreen {
1998:   0% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(16, 185, 129, 0.5); }
1999:   70% { transform: scale(1); box-shadow: 0 0 0 6px rgba(16, 185, 129, 0); }
2000:   100% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(16, 185, 129, 0); }
2001: }
2002: 
2003: @media (max-width: 900px) {
2004:   .editorial-hero-grid,
2005:   .branch-detail-grid,
2006:   .contact-layout-grid {
2007:     grid-template-columns: 1fr;
2008:   }
2009: 
2010:   .milestones-grid {
2011:     grid-template-columns: repeat(2, 1fr);
2012:   }
2013: 
2014:   .values-grid {
2015:     grid-template-columns: 1fr;
2016:   }
2017: 
2018:   .branch-tabs-row {
2019:     flex-direction: column;
2020:   }
2021: }
``````
</details>

<details><summary>Step 12 (GENERIC) Details</summary>

``````
Created At: 2026-11-30T16:09:45+05:00
Completed At: 2026-11-30T16:09:46+05:00
Created At: 2026-11-30T16:09:45+05:00
Completed At: 2026-11-30T16:09:46+05:00
Showing lines 801-1600 of 1630
801: 
802:       // Event delegation for "Add to Cart" buttons
803:       productsGrid.querySelectorAll('.btn-add-cart').forEach(btn => {
804:         btn.addEventListener('click', (e) => {
805:           e.stopPropagation();
806:           const pid = btn.getAttribute('data-id');
807:           addToCart(pid, 1);
808:         });
809:       });
810:     }
811:   }
812: 
813:   /* -------------------------------------------------------------------------- */
814:   /* 12. HOMEPAGE: INTERACTIVE BUNDLE SAVINGS CALCULATOR                        */
815:   /* -------------------------------------------------------------------------- */
816:   function initBundleCalculator() {
817:     const listContainer = document.getElementById('bundle-items-list');
818:     const subtotalEl = document.getElementById('bundle-calc-subtotal');
819:     const discountEl = document.getElementById('bundle-calc-discount');
820:     const totalEl = document.getElementById('bundle-calc-total');
821:     const savingsEl = document.getElementById('bundle-calc-savings');
822:     const addBundleBtn = document.getElementById('bundle-add-to-cart-btn');
823: 
824:     if (!listContainer || typeof BUNDLE_ITEMS === 'undefined') return;
825: 
826:     // Initialize checked state from defaultSelected
827:     bundleSelectedIds = BUNDLE_ITEMS.filter(item => item.defaultSelected).map(item => item.id);
828: 
829:     // Render Items
830:     listContainer.innerHTML = BUNDLE_ITEMS.map(item => {
831:       const isChecked = bundleSelectedIds.includes(item.id);
832:       return `
833:         <label class="bundle-item-row" for="chk-${item.id}">
834:           <div class="bundle-checkbox-wrapper">
835:             <input type="checkbox" id="chk-${item.id}" class="bundle-checkbox" data-id="${item.id}" ${isChecked ? 'checked' : ''}>
836:           </div>
837:           <div class="bundle-item-info">
838:             <div class="bundle-item-role">${item.role}</div>
839:             <div class="bundle-item-name">${escapeHtml(item.name)}</div>
840:             <div class="bundle-item-specs">${item.specsSummary}</div>
841:           </div>
842:           <div class="bundle-item-price">${formatCurrency(item.price)}</div>
843:         </label>
844:       `;
845:     }).join('');
846: 
847:     // Attach checkbox change events
848:     listContainer.querySelectorAll('.bundle-checkbox').forEach(chk => {
849:       chk.addEventListener('change', (e) => {
850:         const id = chk.getAttribute('data-id');
851:         if (e.target.checked) {
852:           if (!bundleSelectedIds.includes(id)) bundleSelectedIds.push(id);
853:         } else {
854:           bundleSelectedIds = bundleSelectedIds.filter(item => item !== id);
855:         }
856:         recalculateBundle();
857:       });
858:     });
859: 
860:     function recalculateBundle() {
861:       const selectedItems = BUNDLE_ITEMS.filter(item => bundleSelectedIds.includes(item.id));
862:       const subtotal = selectedItems.reduce((sum, item) => sum + item.price, 0);
863: 
864:       // 10% Bundle Discount Rule
865:       const discountPercentage = 0.10;
866:       const discountAmount = Math.round(subtotal * discountPercentage);
867:       const finalTotal = subtotal - discountAmount;
868: 
869:       if (subtotalEl) subtotalEl.textContent = formatCurrency(subtotal);
870:       if (discountEl) discountEl.textContent = `-${formatCurrency(discountAmount)}`;
871:       if (savingsEl) savingsEl.textContent = formatCurrency(discountAmount);
872:       if (totalEl) totalEl.textContent = formatCurrency(finalTotal);
873: 
874:       if (addBundleBtn) {
875:         addBundleBtn.disabled = selectedItems.length === 0;
876:         addBundleBtn.textContent = selectedItems.length > 0
877:           ? `Add Bundle to Cart (${selectedItems.length} Items)`
878:           : `Select Hardware Components`;
879:       }
880:     }
881: 
882:     if (addBundleBtn) {
883:       addBundleBtn.addEventListener('click', () => {
884:         const selectedItems = BUNDLE_ITEMS.filter(item => bundleSelectedIds.includes(item.id));
885:         if (selectedItems.length === 0) {
886:           showToast('Please select at least one component for your bundle.', 'warning');
887:           return;
888:         }
889: 
890:         selectedItems.forEach(item => {
891:           addToCart(item.productId, 1, { silent: true });
892:         });
893: 
894:         showToast(`Added ${selectedItems.length} bundle items to your cart with 10% savings!`, 'success');
895:         openCartDrawer();
896:       });
897:     }
898: 
899:     recalculateBundle();
900:   }
901: 
902:   /* -------------------------------------------------------------------------- */
903:   /* 13. HOMEPAGE: NEWSLETTER FORM VALIDATION                                    */
904:   /* -------------------------------------------------------------------------- */
905:   function initNewsletterForm() {
906:     const form = document.getElementById('newsletter-form');
907:     const emailInput = document.getElementById('newsletter-email');
908:     const errorMsg = document.getElementById('newsletter-error');
909:     const successBox = document.getElementById('newsletter-success');
910: 
911:     if (!form || !emailInput) return;
912: 
913:     form.addEventListener('submit', (e) => {
914:       e.preventDefault();
915:       const email = emailInput.value.trim();
916:       const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
917: 
918:       if (!email) {
919:         showError('Please enter your email address.');
920:         return;
921:       }
922: 
923:       if (!emailRegex.test(email)) {
924:         showError('Please enter a valid email address (e.g., student@university.edu).');
925:         return;
926:       }
927: 
928:       // Valid state
929:       clearError();
930:       const submitBtn = form.querySelector('button[type="submit"]');
931:       if (submitBtn) {
932:         submitBtn.disabled = true;
933:         submitBtn.textContent = 'Subscribing...';
934:       }
935: 
936:       setTimeout(() => {
937:         form.style.display = 'none';
938:         if (successBox) {
939:           successBox.innerHTML = `<strong>Welcome to TechVault Insiders!</strong><br>A 5% welcome voucher code has been dispatched to <em>${escapeHtml(email)}</em>.`;
940:           successBox.classList.add('show');
941:         }
942:         showToast('Successfully subscribed to hardware restock alerts!', 'success');
943:       }, 700);
944:     });
945: 
946:     emailInput.addEventListener('input', () => {
947:       clearError();
948:     });
949: 
950:     function showError(msg) {
951:       emailInput.classList.add('error');
952:       if (errorMsg) {
953:         errorMsg.textContent = msg;
954:         errorMsg.classList.add('show');
955:       }
956:     }
957: 
958:     function clearError() {
959:       emailInput.classList.remove('error');
960:       if (errorMsg) {
961:         errorMsg.classList.remove('show');
962:       }
963:     }
964:   }
965: 
966:   /* -------------------------------------------------------------------------- */
967:   /* 14. SUBPAGE: ANIMATED STORE MILESTONE COUNTERS (PAGES/ABOUT.HTML)          */
968:   /* -------------------------------------------------------------------------- */
969:   function initMilestoneCounters() {
970:     const counterElements = document.querySelectorAll('.milestone-counter');
971:     if (!counterElements.length) return;
972: 
973:     let hasAnimated = false;
974: 
975:     function runCounters() {
976:       if (hasAnimated) return;
977:       hasAnimated = true;
978: 
979:       counterElements.forEach(el => {
980:         const target = parseFloat(el.getAttribute('data-target') || '0');
981:         const prefix = el.getAttribute('data-prefix') || '';
982:         const suffix = el.getAttribute('data-suffix') || '';
983:         const isDecimal = String(target).includes('.');
984:         const duration = 1800; // ms
985:         const startTime = performance.now();
986: 
987:         function update(currentTime) {
988:           const elapsed = currentTime - startTime;
989:           const progress = Math.min(elapsed / duration, 1);
990:           // Ease out cubic
991:           const easeProgress = 1 - Math.pow(1 - progress, 3);
992:           const currentVal = target * easeProgress;
993: 
994:           if (isDecimal) {
995:             el.textContent = `${prefix}${currentVal.toFixed(1)}${suffix}`;
996:           } else {
997:             el.textContent = `${prefix}${Math.floor(currentVal).toLocaleString()}${suffix}`;
998:           }
999: 
1000:           if (progress < 1) {
1001:             requestAnimationFrame(update);
1002:           } else {
1003:             if (isDecimal) {
1004:               el.textContent = `${prefix}${target.toFixed(1)}${suffix}`;
1005:             } else {
1006:               el.textContent = `${prefix}${target.toLocaleString()}${suffix}`;
1007:             }
1008:           }
1009:         }
1010: 
1011:         requestAnimationFrame(update);
1012:       });
1013:     }
1014: 
1015:     const observerTarget = document.getElementById('milestones-grid') || counterElements[0];
1016:     if (observerTarget && 'IntersectionObserver' in window) {
1017:       const observer = new IntersectionObserver((entries) => {
1018:         entries.forEach(entry => {
1019:           if (entry.isIntersecting) {
1020:             runCounters();
1021:             observer.disconnect();
1022:           }
1023:         });
1024:       }, { threshold: 0.2 });
1025:       observer.observe(observerTarget);
1026:     } else {
1027:       runCounters();
1028:     }
1029:   }
1030: 
1031:   /* -------------------------------------------------------------------------- */
1032:   /* 15. SUBPAGE: INTERACTIVE EXPERIENCE CENTER / BRANCH SELECTOR               */
1033:   /* -------------------------------------------------------------------------- */
1034:   function initBranchSelector() {
1035:     const wrapper = document.getElementById('branch-selector-wrapper');
1036:     if (!wrapper || typeof STORE_BRANCHES === 'undefined' || !STORE_BRANCHES.length) return;
1037: 
1038:     let activeIndex = 0;
1039: 
1040:     function isLabOpen(branch) {
1041:       const now = new Date();
1042:       // UTC + 5 for PKT
1043:       const pktHours = (now.getUTCHours() + 5 + now.getUTCMinutes() / 60) % 24;
1044:       const day = now.getUTCDay(); // 0 is Sunday
1045:       if (day === 0) return false;
1046:       return pktHours >= (branch.openHour || 11) && pktHours < (branch.closeHour || 21);
1047:     }
1048: 
1049:     function render() {
1050:       const branch = STORE_BRANCHES[activeIndex];
1051:       const open = isLabOpen(branch);
1052: 
1053:       wrapper.innerHTML = `
1054:         <div class="branch-selector-container">
1055:           <div class="branch-tabs-row" role="tablist" aria-label="Experience Centers">
1056:             ${STORE_BRANCHES.map((b, idx) => `
1057:               <button type="button" class="branch-tab-btn ${idx === activeIndex ? 'active' : ''}" data-idx="${idx}" role="tab" aria-selected="${idx === activeIndex}">
1058:                 <span class="tab-city-icon">📍</span>
1059:                 <span class="tab-text-wrap">
1060:                   <span class="tab-branch-city">${escapeHtml(b.city)} Campus</span>
1061:                   <span class="tab-branch-name">${escapeHtml(b.shortName || b.name)}</span>
1062:                 </span>
1063:                 ${isLabOpen(b) ? '<span class="tab-live-pulse" title="PC Build Lab Active"></span>' : ''}
1064:               </button>
1065:             `).join('')}
1066:           </div>
1067: 
1068:           <div class="branch-detail-card" role="tabpanel">
1069:             <div class="branch-detail-header">
1070:               <div>
1071:                 <span class="section-tag" style="font-size: 0.75rem; margin-bottom: 0.4rem;">${escapeHtml(branch.city)} Flagship Campus</span>
1072:                 <h3 class="branch-detail-title">${escapeHtml(branch.name)}</h3>
1073:                 <p class="branch-detail-address">
1074:                   <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
1075:                   <span>${escapeHtml(branch.address)}</span>
1076:                 </p>
1077:               </div>
1078: 
1079:               <div class="branch-live-status-wrap">
1080:                 <div class="live-status-badge ${open ? 'status-open' : 'status-closed'}">
1081:                   <span class="pulse-dot"></span>
1082:                   <strong>${open ? 'Live: PC Build Lab Open' : 'PC Build Lab Closed for Intake'}</strong>
1083:                 </div>
1084:                 <span class="status-subtext">${open ? `Operating Today Until ${branch.closeHour > 12 ? (branch.closeHour - 12) + ':00 PM' : branch.closeHour + ':00 AM'} PKT` : 'Walk-in Intake Reopens Tomorrow at 11:00 AM PKT'}</span>
1085:               </div>
1086:             </div>
1087: 
1088:             <div class="branch-detail-grid">
1089:               <div class="branch-info-col">
1090:                 <div class="branch-info-item">
1091:                   <div class="info-label">Operating Schedule</div>
1092:                   <div class="info-value"><strong>${escapeHtml(branch.hours)}</strong></div>
1093:                 </div>
1094:                 <div class="branch-info-item">
1095:                   <div class="info-label">Direct Line</div>
1096:                   <div class="info-value"><a href="tel:${branch.phone.replace(/[^0-9+]/g, '')}" class="text-accent">${escapeHtml(branch.phone)}</a></div>
1097:                 </div>
1098:                 <div class="branch-info-item">
1099:                   <div class="info-label">Campus Inquiries</div>
1100:                   <div class="info-value"><a href="mailto:${branch.email}" class="text-accent">${escapeHtml(branch.email)}</a></div>
1101:                 </div>
1102:                 <div class="branch-info-item">
1103:                   <div class="info-label">Assembly & RMA SLA</div>
1104:                   <div class="info-value"><span class="badge badge-accent">${escapeHtml(branch.turnaround || 'Same-Day Triage')}</span></div>
1105:                 </div>
1106:               </div>
1107: 
1108:               <div class="branch-features-col">
1109:                 <div class="info-label" style="margin-bottom: 0.6rem;">Specialized Center Facilities & Testing Suites</div>
1110:                 <div class="branch-tags-list">
1111:                   ${(branch.features || []).map(f => `
1112:                     <div class="branch-feature-pill">
1113:                       <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>
1114:                       <span>${escapeHtml(f)}</span>
1115:                     </div>
1116:                   `).join('')}
1117:                 </div>
1118:                 ${branch.leadTechnician ? `
1119:                   <div class="branch-tech-note">
1120:                     <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
1121:                     <span><strong>Supervising Engineer:</strong> ${escapeHtml(branch.leadTechnician)} • ${escapeHtml(branch.benchmarkingBenches || 'Certified Lab')}</span>
1122:                   </div>
1123:                 ` : ''}
1124:               </div>
1125:             </div>
1126: 
1127:             <div class="branch-actions-row">
1128:               <button type="button" class="btn btn-primary btn-sm btn-directions" data-addr="${escapeHtml(branch.address)}">
1129:                 <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>
1130:                 Copy Center Address
1131:               </button>
1132:               <a href="contact.html?branch=${encodeURIComponent(branch.id)}" class="btn btn-outline btn-sm">
1133:                 Book Walk-In Rig Consultation
1134:               </a>
1135:             </div>
1136:           </div>
1137:         </div>
1138:       `;
1139: 
1140:       const tabs = wrapper.querySelectorAll('.branch-tab-btn');
1141:       tabs.forEach(tab => {
1142:         tab.addEventListener('click', () => {
1143:           activeIndex = parseInt(tab.getAttribute('data-idx'), 10);
1144:           render();
1145:         });
1146:       });
1147: 
1148:       const copyBtn = wrapper.querySelector('.btn-directions');
1149:       if (copyBtn) {
1150:         copyBtn.addEventListener('click', () => {
1151:           const addr = copyBtn.getAttribute('data-addr');
1152:           if (navigator.clipboard) {
1153:             navigator.clipboard.writeText(addr).then(() => {
1154:               showToast('Center address copied to clipboard!', 'success');
1155:             }).catch(() => {
1156:               showToast(addr, 'info');
1157:             });
1158:           } else {
1159:             showToast(addr, 'info');
1160:           }
1161:         });
1162:       }
1163:     }
1164: 
1165:     render();
1166:   }
1167: 
1168:   /* -------------------------------------------------------------------------- */
1169:   /* 16. SUBPAGE: CUSTOMER & RMA SUPPORT TICKET FORM (PAGES/CONTACT.HTML)       */
1170:   /* -------------------------------------------------------------------------- */
1171:   const TICKET_STORAGE_KEY = 'techvault_support_tickets';
1172: 
1173:   function initSupportTicketForm() {
1174:     const form = document.getElementById('support-ticket-form');
1175:     if (!form) return;
1176: 
1177:     const nameInput = document.getElementById('ticket-name');
1178:     const emailInput = document.getElementById('ticket-email');
1179:     const orderInput = document.getElementById('ticket-order-id');
1180:     const categorySelect = document.getElementById('ticket-category');
1181:     const descInput = document.getElementById('ticket-description');
1182:     const confirmationBox = document.getElementById('ticket-confirmation-card');
1183:     const recentTicketsList = document.getElementById('recent-tickets-list');
1184:     const recentTicketsWrap = document.getElementById('recent-tickets-container');
1185: 
1186:     function setFieldState(field, isValid, errorMsg = '') {
1187:       const errorDiv = document.getElementById(`${field.id}-error`);
1188:       if (isValid) {
1189:         field.classList.remove('is-invalid');
1190:         field.classList.add('is-valid');
1191:         if (errorDiv) {
1192:           errorDiv.textContent = '';
1193:           errorDiv.style.display = 'none';
1194:         }
1195:       } else {
1196:         field.classList.remove('is-valid');
1197:         field.classList.add('is-invalid');
1198:         if (errorDiv) {
1199:           errorDiv.textContent = errorMsg;
1200:           errorDiv.style.display = 'block';
1201:         }
1202:       }
1203:       return isValid;
1204:     }
1205: 
1206:     function validateName() {
1207:       const val = (nameInput.value || '').trim();
1208:       if (!val) {
1209:         return setFieldState(nameInput, false, 'Full name is required.');
1210:       }
1211:       if (val.length < 3) {
1212:         return setFieldState(nameInput, false, 'Name must be at least 3 characters.');
1213:       }
1214:       return setFieldState(nameInput, true);
1215:     }
1216: 
1217:     function validateEmail() {
1218:       const val = (emailInput.value || '').trim();
1219:       const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
1220:       if (!val) {
1221:         return setFieldState(emailInput, false, 'Email address is required.');
1222:       }
1223:       if (!emailRegex.test(val)) {
1224:         return setFieldState(emailInput, false, 'Please enter a valid email address (e.g. user@domain.com).');
1225:       }
1226:       return setFieldState(emailInput, true);
1227:     }
1228: 
1229:     function validateOrder() {
1230:       const val = (orderInput.value || '').trim();
1231:       const orderRegex = /^TV-\d{4,6}$/i;
1232:       if (!val) {
1233:         return setFieldState(orderInput, false, 'Order number is required.');
1234:       }
1235:       if (!orderRegex.test(val)) {
1236:         return setFieldState(orderInput, false, 'Order number must match format TV-XXXX (e.g. TV-8492).');
1237:       }
1238:       return setFieldState(orderInput, true);
1239:     }
1240: 
1241:     function validateCategory() {
1242:       const val = (categorySelect.value || '').trim();
1243:       if (!val) {
1244:         return setFieldState(categorySelect, false, 'Please select an inquiry category.');
1245:       }
1246:       return setFieldState(categorySelect, true);
1247:     }
1248: 
1249:     function validateDesc() {
1250:       const val = (descInput.value || '').trim();
1251:       if (!val) {
1252:         return setFieldState(descInput, false, 'Issue description is required.');
1253:       }
1254:       if (val.length < 15) {
1255:         return setFieldState(descInput, false, 'Please provide more details (minimum 15 characters).');
1256:       }
1257:       return setFieldState(descInput, true);
1258:     }
1259: 
1260:     nameInput.addEventListener('input', validateName);
1261:     nameInput.addEventListener('blur', validateName);
1262: 
1263:     emailInput.addEventListener('input', validateEmail);
1264:     emailInput.addEventListener('blur', validateEmail);
1265: 
1266:     orderInput.addEventListener('input', () => {
1267:       validateOrder();
1268:     });
1269:     orderInput.addEventListener('blur', () => {
1270:       orderInput.value = orderInput.value.toUpperCase().trim();
1271:       validateOrder();
1272:     });
1273: 
1274:     categorySelect.addEventListener('change', validateCategory);
1275: 
1276:     descInput.addEventListener('input', validateDesc);
1277:     descInput.addEventListener('blur', validateDesc);
1278: 
1279:     function loadRecentTickets() {
1280:       if (!recentTicketsList || !recentTicketsWrap) return;
1281:       let tickets = [];
1282:       try {
1283:         const stored = localStorage.getItem(TICKET_STORAGE_KEY);
1284:         tickets = stored ? JSON.parse(stored) : [];
1285:       } catch (e) {
1286:         tickets = [];
1287:       }
1288: 
1289:       if (!tickets.length) {
1290:         recentTicketsWrap.style.display = 'none';
1291:         return;
1292:       }
1293: 
1294:       recentTicketsWrap.style.display = 'block';
1295:       recentTicketsList.innerHTML = tickets.slice().reverse().map(t => `
1296:         <div class="recent-ticket-item">
1297:           <div class="recent-ticket-top">
1298:             <span class="ticket-badge-id">#${escapeHtml(t.id)}</span>
1299:             <span class="ticket-status-pill status-${(t.status || 'Logged').toLowerCase()}">${escapeHtml(t.status || 'Logged')}</span>
1300:           </div>
1301:           <div class="recent-ticket-body">
1302:             <strong>${escapeHtml(t.category)}</strong> (Order: <code>${escapeHtml(t.orderId)}</code>)
1303:             <p class="recent-ticket-desc">${escapeHtml(t.description)}</p>
1304:           </div>
1305:           <div class="recent-ticket-meta">Logged: ${escapeHtml(t.timestamp)} • Target SLA: &lt; 4 Hours</div>
1306:         </div>
1307:       `).join('');
1308:     }
1309: 
1310:     loadRecentTickets();
1311: 
1312:     form.addEventListener('submit', (e) => {
1313:       e.preventDefault();
1314: 
1315:       const isNameValid = validateName();
1316:       const isEmailValid = validateEmail();
1317:       const isOrderValid = validateOrder();
1318:       const isCatValid = validateCategory();
1319:       const isDescValid = validateDesc();
1320: 
1321:       if (!isNameValid || !isEmailValid || !isOrderValid || !isCatValid || !isDescValid) {
1322:         showToast('Please fix the highlighted form errors before submitting.', 'danger');
1323:         const firstInvalid = form.querySelector('.is-invalid');
1324:         if (firstInvalid) firstInvalid.focus();
1325:         return;
1326:       }
1327: 
1328:       const submitBtn = form.querySelector('button[type="submit"]');
1329:       if (submitBtn) {
1330:         submitBtn.disabled = true;
1331:         submitBtn.textContent = 'Registering Ticket...';
1332:       }
1333: 
1334:       setTimeout(() => {
1335:         const ticketId = `TKT-${Math.floor(10000 + Math.random() * 90000)}`;
1336:         const now = new Date();
1337:         const timestamp = now.toLocaleDateString('en-US', {
1338:           month: 'short',
1339:           day: 'numeric',
1340:           year: 'numeric'
1341:         }) + ' at ' + now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
1342: 
1343:         const ticketData = {
1344:           id: ticketId,
1345:           name: nameInput.value.trim(),
1346:           email: emailInput.value.trim(),
1347:           orderId: orderInput.value.trim().toUpperCase(),
1348:           category: categorySelect.options[categorySelect.selectedIndex].text,
1349:           categoryValue: categorySelect.value,
1350:           description: descInput.value.trim(),
1351:           timestamp: timestamp,
1352:           status: 'Logged'
1353:         };
1354: 
1355:         try {
1356:           const stored = localStorage.getItem(TICKET_STORAGE_KEY);
1357:           const tickets = stored ? JSON.parse(stored) : [];
1358:           tickets.push(ticketData);
1359:           localStorage.setItem(TICKET_STORAGE_KEY, JSON.stringify(tickets));
1360:         } catch (err) {
1361:           console.warn('Failed to save ticket to localStorage', err);
1362:         }
1363: 
1364:         if (confirmationBox) {
1365:           confirmationBox.innerHTML = `
1366:             <div class="ticket-confirm-content">
1367:               <div class="ticket-confirm-icon">✓</div>
1368:               <span class="section-tag" style="margin-bottom: 0.35rem;">Support Request Registered</span>
1369:               <h3 style="font-size: 1.4rem; margin-bottom: 0.5rem; color: var(--text-primary);">Ticket #${ticketId} Created</h3>
1370:               <p style="color: var(--text-muted); font-size: 0.9rem; margin-bottom: 1.5rem;">
1371:                 A confirmation with your tracking link has been dispatched to <strong>${escapeHtml(ticketData.email)}</strong>. Our hardware engineers are assigned.
1372:               </p>
1373: 
1374:               <div class="ticket-summary-table">
1375:                 <div class="summary-row"><span>Ticket Reference:</span><strong>#${ticketId}</strong></div>
1376:                 <div class="summary-row"><span>Client Name:</span><strong>${escapeHtml(ticketData.name)}</strong></div>
1377:                 <div class="summary-row"><span>Order Number:</span><strong>${escapeHtml(ticketData.orderId)}</strong></div>
1378:                 <div class="summary-row"><span>Inquiry Class:</span><strong>${escapeHtml(ticketData.category)}</strong></div>
1379:                 <div class="summary-row"><span>Target Response SLA:</span><strong class="text-accent">&lt; 4 Business Hours</strong></div>
1380:                 <div class="summary-row"><span>Registered Timestamp:</span><span>${escapeHtml(ticketData.timestamp)}</span></div>
1381:               </div>
1382: 
1383:               <div style="margin-top: 1.5rem; display: flex; gap: 0.75rem; flex-wrap: wrap;">
1384:                 <button type="button" class="btn btn-outline btn-sm" id="btn-submit-another">Submit Another Request</button>
1385:                 <a href="#recent-tickets-container" class="btn btn-primary btn-sm">View Saved Tickets</a>
1386:               </div>
1387:             </div>
1388:           `;
1389:           confirmationBox.style.display = 'block';
1390:           form.style.display = 'none';
1391: 
1392:           const anotherBtn = confirmationBox.querySelector('#btn-submit-another');
1393:           if (anotherBtn) {
1394:             anotherBtn.addEventListener('click', () => {
1395:               form.reset();
1396:               [nameInput, emailInput, orderInput, categorySelect, descInput].forEach(f => {
1397:                 f.classList.remove('is-valid', 'is-invalid');
1398:               });
1399:               confirmationBox.style.display = 'none';
1400:               form.style.display = 'block';
1401:             });
1402:           }
1403:         }
1404: 
1405:         if (submitBtn) {
1406:           submitBtn.disabled = false;
1407:           submitBtn.textContent = 'Submit Support Ticket';
1408:         }
1409: 
1410:         showToast(`Ticket #${ticketId} submitted! Response ETA < 4 hours.`, 'success');
1411:         loadRecentTickets();
1412:       }, 500);
1413:     });
1414:   }
1415: 
1416:   /* -------------------------------------------------------------------------- */
1417:   /* 17. SUBPAGE: ENHANCED WARRANTY LOOKUP (WITH CHIPS & REMAINING DAYS)         */
1418:   /* -------------------------------------------------------------------------- */
1419:   function initWarrantyLookup() {
1420:     const form = document.getElementById('warranty-lookup-form');
1421:     const serialInput = document.getElementById('warranty-serial-input');
1422:     const resultBox = document.getElementById('warranty-result-box');
1423: 
1424:     if (!form || !serialInput || !resultBox || typeof WARRANTY_DATABASE === 'undefined') return;
1425: 
1426:     function runLookup(serialVal) {
1427:       const serial = (serialVal || serialInput.value).trim().toUpperCase();
1428: 
1429:       if (!serial) {
1430:         showToast('Please enter a hardware serial number to verify.', 'warning');
1431:         serialInput.focus();
1432:         return;
1433:       }
1434: 
1435:       serialInput.value = serial;
1436:       const record = WARRANTY_DATABASE.find(item => item.serialNumber.toUpperCase() === serial);
1437: 
1438:       if (record) {
1439:         const expireDate = new Date(record.expiresOn);
1440:         const today = new Date();
1441:         const diffMs = expireDate - today;
1442:         const remainingDays = Math.max(0, Math.ceil(diffMs / (1000 * 60 * 60 * 24)));
1443:         const totalCoverageDays = (record.warrantyYears || 3) * 365;
1444:         const coveragePct = Math.min(100, Math.max(8, Math.round((remainingDays / totalCoverageDays) * 100)));
1445: 
1446:         resultBox.innerHTML = `
1447:           <div class="warranty-result-card active-verified">
1448:             <div class="warranty-card-header">
1449:               <span class="warranty-status-badge">
1450:                 <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg>
1451:                 Active Official Distributor Coverage
1452:               </span>
1453:               <span class="warranty-days-pill">${remainingDays} Days Remaining</span>
1454:             </div>
1455: 
1456:             <h4 class="warranty-product-name">${escapeHtml(record.product)}</h4>
1457: 
1458:             <div class="warranty-meter-wrapper">
1459:               <div class="warranty-meter-track">
1460:                 <div class="warranty-meter-fill" style="width: ${coveragePct}%;"></div>
1461:               </div>
1462:               <div class="warranty-meter-labels">
1463:                 <span>Purchased: ${escapeHtml(record.purchaseDate)}</span>
1464:                 <span>Valid Until: ${escapeHtml(record.expiresOn)}</span>
1465:               </div>
1466:             </div>
1467: 
1468:             <div class="warranty-spec-grid">
1469:               <div class="warranty-spec-item">
1470:                 <span class="spec-label">Serial Number</span>
1471:                 <span class="spec-val"><code>${escapeHtml(record.serialNumber)}</code></span>
1472:               </div>
1473:               <div class="warranty-spec-item">
1474:                 <span class="spec-label">Distributor Channel</span>
1475:                 <span class="spec-val">${escapeHtml(record.distributor || 'Authorized Local Importer')}</span>
1476:               </div>
1477:               <div class="warranty-spec-item">
1478:                 <span class="spec-label">Warranty Term</span>
1479:                 <span class="spec-val">${escapeHtml(record.warrantyPeriod)}</span>
1480:               </div>
1481:               <div class="warranty-spec-item">
1482:                 <span class="spec-label">RMA Eligibility</span>
1483:                 <span class="spec-val" style="color: var(--color-success); font-weight: 700;">Direct Walk-In or Courier Intake</span>
1484:               </div>
1485:             </div>
1486:           </div>
1487:         `;
1488:         showToast(`Verified: ${record.product}`, 'success');
1489:       } else {
1490:         resultBox.innerHTML = `
1491:           <div class="warranty-result-card not-found">
1492:             <div class="warranty-card-header">
1493:               <span class="warranty-status-badge status-warning">
1494:                 <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
1495:                 Serial Not Registered
1496:               </span>
1497:             </div>
1498:             <p style="margin: 0.6rem 0; font-size: 0.9rem; color: var(--text-secondary); line-height: 1.5;">
1499:               We couldn't locate serial <strong>"${escapeHtml(serial)}"</strong> in our instant active registry.
1500:             </p>
1501:             <p style="font-size: 0.825rem; color: var(--text-muted); margin: 0;">
1502:               Please double check the barcode label on your anti-static packaging or original sales invoice. You can also click any of the sample serial chips above to test the verification pipeline.
1503:             </p>
1504:           </div>
1505:         `;
1506:         showToast('Serial not found in database.', 'warning');
1507:       }
1508: 
1509:       resultBox.classList.add('show');
1510:     }
1511: 
1512:     form.addEventListener('submit', (e) => {
1513:       e.preventDefault();
1514:       runLookup();
1515:     });
1516: 
1517:     const chips = document.querySelectorAll('.serial-chip');
1518:     chips.forEach(chip => {
1519:       chip.addEventListener('click', () => {
1520:         const serial = chip.getAttribute('data-serial') || chip.textContent.trim();
1521:         serialInput.value = serial;
1522:         runLookup(serial);
1523:       });
1524:     });
1525:   }
1526: 
1527:   /* -------------------------------------------------------------------------- */
1528:   /* 18. SUBPAGE: INTERACTIVE FAQ ACCORDION                                     */
1529:   /* -------------------------------------------------------------------------- */
1530:   function initFaqAccordion() {
1531:     const accordion = document.getElementById('faq-accordion-list');
1532:     if (!accordion) return;
1533: 
1534:     if (typeof FAQS !== 'undefined' && FAQS.length && !accordion.children.length) {
1535:       accordion.innerHTML = FAQS.map((faq, idx) => `
1536:         <div class="faq-accordion-item ${idx === 0 ? 'active' : ''}">
1537:           <button type="button" class="faq-accordion-trigger" aria-expanded="${idx === 0 ? 'true' : 'false'}" aria-controls="faq-panel-${idx}">
1538:             <span class="faq-question-text">${escapeHtml(faq.question)}</span>
1539:             <span class="faq-chevron-icon" aria-hidden="true">
1540:               <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m6 9 6 6 6-6"/></svg>
1541:             </span>
1542:           </button>
1543:           <div class="faq-accordion-panel" id="faq-panel-${idx}" style="${idx === 0 ? 'max-height: 500px;' : 'max-height: 0;'}">
1544:             <div class="faq-panel-inner">
1545:               <p>${escapeHtml(faq.answer)}</p>
1546:             </div>
1547:           </div>
1548:         </div>
1549:       `).join('');
1550:     }
1551: 
1552:     const triggers = accordion.querySelectorAll('.faq-accordion-trigger');
1553:     triggers.forEach(btn => {
1554:       btn.addEventListener('click', () => {
1555:         const item = btn.closest('.faq-accordion-item');
1556:         const panel = item.querySelector('.faq-accordion-panel');
1557:         const isExpanded = btn.getAttribute('aria-expanded') === 'true';
1558: 
1559:         if (isExpanded) {
1560:           btn.setAttribute('aria-expanded', 'false');
1561:           item.classList.remove('active');
1562:           panel.style.maxHeight = '0';
1563:         } else {
1564:           btn.setAttribute('aria-expanded', 'true');
1565:           item.classList.add('active');
1566:           panel.style.maxHeight = `${panel.scrollHeight + 30}px`;
1567:         }
1568:       });
1569:     });
1570:   }
1571: 
1572:   /* -------------------------------------------------------------------------- */
1573:   /* 19. SUBPAGE: DYNAMIC BRANCHES & TEAM RENDERERS                             */
1574:   /* -------------------------------------------------------------------------- */
1575:   function renderStoreBranches() {
1576:     const container = document.getElementById('branches-container');
1577:     if (!container || typeof STORE_BRANCHES === 'undefined') return;
1578: 
1579:     container.innerHTML = STORE_BRANCHES.map(branch => `
1580:       <div class="branch-card card-hover">
1581:         <span class="section-tag" style="font-size: 0.7rem; margin-bottom: 0.5rem;">${branch.city} Campus</span>
1582:         <h4>${escapeHtml(branch.name)}</h4>
1583:         <p style="font-size: 0.875rem; color: var(--text-secondary); margin-bottom: 1rem;">${escapeHtml(branch.address)}</p>
1584:         <div style="font-size: 0.825rem; color: var(--text-muted); line-height: 1.6;">
1585:           <div><strong>Phone:</strong> ${branch.phone}</div>
1586:           <div><strong>Hours:</strong> ${branch.hours}</div>
1587:         </div>
1588:         <div style="margin-top: 1rem; display: flex; flex-wrap: wrap; gap: 0.35rem;">
1589:           ${(branch.features || []).map(f => `<span class="badge" style="background-color: var(--bg-secondary); border: 1px solid var(--border-light); font-size: 0.7rem;">${f}</span>`).join('')}
1590:         </div>
1591:       </div>
1592:     `).join('');
1593:   }
1594: 
1595:   function renderTeamMembers() {
1596:     const container = document.getElementById('team-container');
1597:     if (!container || typeof PROJECT_TEAM === 'undefined') return;
1598: 
1599:     container.innerHTML = PROJECT_TEAM.map((member, idx) => `
1600:       <div class="team-card card-hover">
``````
</details>

<details><summary>Step 13 (GENERIC) Details</summary>

``````
Created At: 2026-11-30T16:09:45+05:00
Completed At: 2026-11-30T16:09:46+05:00
Created At: 2026-11-30T16:09:45+05:00
Completed At: 2026-11-30T16:09:46+05:00
Showing lines 1601-1630 of 1630
1601:         <div class="team-avatar-box">M${idx + 1}</div>
1602:         <h4 style="font-size: 1.1rem; margin-bottom: 0.25rem;">${member.role}</h4>
1603:         <p style="font-size: 0.875rem; color: var(--text-muted);">${member.contribution}</p>
1604:       </div>
1605:     `).join('');
1606:   }
1607: 
1608:   /* -------------------------------------------------------------------------- */
1609:   /* 16. FORMATTING & STRING HELPERS                                            */
1610:   /* -------------------------------------------------------------------------- */
1611:   function formatCurrency(amount) {
1612:     const symbol = (typeof SITE_CONFIG !== 'undefined' && SITE_CONFIG.currencySymbol) ? SITE_CONFIG.currencySymbol : 'PKR ';
1613:     return `${symbol}${Number(amount).toLocaleString('en-US')}`;
1614:   }
1615: 
1616:   function escapeHtml(str) {
1617:     if (!str) return '';
1618:     return String(str)
1619:       .replace(/&/g, '&amp;')
1620:       .replace(/</g, '&lt;')
1621:       .replace(/>/g, '&gt;')
1622:       .replace(/"/g, '&quot;')
1623:       .replace(/'/g, '&#039;');
1624:   }
1625: 
1626:   // Export helpers for teammate usage
1627:   window.formatCurrency = formatCurrency;
1628:   window.escapeHtml = escapeHtml;
1629: 
1630: })();
``````
</details>

<details><summary>Step 14 (GENERIC) Details</summary>

``````
Created At: 2026-11-30T16:09:46+05:00
Completed At: 2026-11-30T16:09:46+05:00
Created At: 2026-11-30T16:09:46+05:00
Completed At: 2026-11-30T16:09:46+05:00
Showing lines 1-202 of 202
1: <!DOCTYPE html>
2: <html lang="en">
3: <head>
4:   <meta charset="UTF-8">
5:   <meta name="viewport" content="width=device-width, initial-scale=1.0">
6:   <title>About Us | TechVault — Precision Hardware & Custom PC Engineering</title>
7:   <meta name="description" content="Discover TechVault's brand philosophy, our 24-hour thermal burn-in standards, store milestones, and nationwide experience centers in Islamabad, Lahore, and Karachi.">
8:   
9:   <link rel="icon" type="image/png" href="../assets/images/logo.png">
10:   <link rel="stylesheet" href="../css/style.css">
11:   <link rel="stylesheet" href="../css/pages.css">
12: </head>
13: <body>
14: 
15:   <!-- ================= ANNOUNCEMENT BAR ================= -->
16:   <aside class="announcement-bar" role="region" aria-label="Announcement">
17:     <div class="container">
18:       <div class="announcement-text">
19:         <span class="announcement-badge">CAMPUS HUB</span>
20:         <span id="announcement-dynamic-text">Free express shipping on PC builds over PKR 25,000 • 2-Year Official Brand Warranty</span>
21:       </div>
22:       <div class="announcement-contact">
23:         <span>Helpline: <a href="tel:+924235789911" class="dynamic-phone-link">+92 (0) 42 3578 9911</a></span>
24:         <span>•</span>
25:         <a href="contact.html">Store Locator</a>
26:       </div>
27:     </div>
28:   </aside>
29: 
30:   <!-- ================= STICKY NAVBAR ================= -->
31:   <header class="site-header">
32:     <div class="container">
33:       <nav class="navbar" aria-label="Main Navigation">
34:         
35:         <a href="../index.html" class="brand-logo-link" aria-label="TechVault Home">
36:           <img src="../assets/images/logo.png" alt="TechVault Logo" class="brand-logo-image" onerror="this.style.display='none'; if(this.nextElementSibling) this.nextElementSibling.style.display='flex';">
37:           <div class="brand-text-fallback">
38:             <span class="brand-title"><span>Tech</span>Vault</span>
39:             <span class="brand-sub">Gaming Gear & PC Parts</span>
40:           </div>
41:         </a>
42: 
43:         <ul class="nav-menu">
44:           <li class="nav-item">
45:             <a href="../index.html" class="nav-link">Home</a>
46:           </li>
47:           <li class="nav-item has-dropdown">
48:             <a href="gpus.html" class="nav-link">
49:               Shop Hardware
50:               <svg class="dropdown-arrow" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m6 9 6 6 6-6"/></svg>
51:             </a>
52:             <div class="dropdown-menu">
53:               <a href="gpus.html" class="dropdown-item">Graphics Cards (GPUs)</a>
54:               <a href="processors.html" class="dropdown-item">Processors (CPUs)</a>
55:               <a href="peripherals.html" class="dropdown-item">Keyboards & Mice</a>
56:               <a href="monitors.html" class="dropdown-item">Gaming Monitors</a>
57:               <a href="pc-builder.html" class="dropdown-item" style="color: var(--primary-color); font-weight: 600;">Custom PC Builder</a>
58:             </div>
59:           </li>
60:           <li class="nav-item">
61:             <a href="about.html" class="nav-link">About Us</a>
62:           </li>
63:           <li class="nav-item">
64:             <a href="contact.html" class="nav-link">Contact & Support</a>
65:           </li>
66:         </ul>
67: 
68:         <div class="nav-actions">
69:           <button type="button" class="nav-action-btn search-trigger-btn" aria-label="Search">
70:             <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
71:           </button>
72:           <a href="contact.html" class="nav-action-btn" aria-label="Account">
73:             <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
74:           </a>
75:           <button type="button" class="nav-action-btn cart-btn cart-trigger-btn" aria-label="Cart">
76:             <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/></svg>
77:             <span class="cart-count-badge" style="display: none;">0</span>
78:           </button>
79:           <button type="button" class="mobile-menu-toggle" id="mobile-menu-toggle" aria-label="Menu">
80:             <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>
81:           </button>
82:         </div>
83: 
84:       </nav>
85:     </div>
86:   </header>
87: 
88:   <!-- ================= SLIDE-OVER CART DRAWER ================= -->
89:   <div class="cart-drawer-overlay" id="cart-drawer-overlay">
90:     <div class="cart-drawer">
91:       <div class="cart-drawer-header">
92:         <h3 class="cart-drawer-title">Your Hardware Cart</h3>
93:         <button type="button" class="cart-drawer-close" id="cart-drawer-close">✕</button>
94:       </div>
95:       <div class="cart-shipping-meter">
96:         <div class="shipping-meter-text" id="shipping-meter-status">Add PKR 25,000 for Free Express Delivery!</div>
97:         <div class="shipping-progress-bg">
98:           <div class="shipping-progress-fill" id="shipping-meter-bar"></div>
99:         </div>
100:       </div>
101:       <div class="cart-drawer-body">
102:         <div class="cart-empty-state" id="cart-drawer-empty">
103:           <h4>Your cart is empty</h4>
104:           <p>Explore our catalog to add gaming components.</p>
105:           <a href="../index.html#featured-products" class="btn btn-primary btn-sm">Explore Gear</a>
106:         </div>
107:         <div id="cart-drawer-items"></div>
108:       </div>
109:       <div class="cart-drawer-footer" id="cart-drawer-footer" style="display: none;">
110:         <div class="cart-subtotal-row">
111:           <span>Subtotal</span>
112:           <span class="cart-subtotal-amount" id="cart-drawer-subtotal">PKR 0</span>
113:         </div>
114:         <button type="button" class="btn btn-primary btn-block btn-lg" id="cart-drawer-checkout">Checkout</button>
115:         <button type="button" class="btn btn-outline btn-block btn-sm" id="cart-drawer-clear" style="margin-top: 0.5rem;">Clear</button>
116:       </div>
117:     </div>
118:   </div>
119: 
120:   <!-- ================= MOBILE DRAWER ================= -->
121:   <div class="mobile-drawer-overlay" id="mobile-drawer-overlay">
122:     <div class="mobile-drawer">
123:       <div class="mobile-drawer-header">
124:         <span class="brand-title"><span>Tech</span>Vault</span>
125:         <button type="button" class="btn-icon" id="mobile-drawer-close">✕</button>
126:       </div>
127:       <div class="mobile-drawer-nav">
128:         <a href="../index.html" class="mobile-nav-link">Home</a>
129:         <a href="gpus.html" class="mobile-nav-link">Graphics Cards</a>
130:         <a href="processors.html" class="mobile-nav-link">Processors</a>
131:         <a href="peripherals.html" class="mobile-nav-link">Peripherals</a>
132:         <a href="monitors.html" class="mobile-nav-link">Monitors</a>
133:         <a href="pc-builder.html" class="mobile-nav-link" style="color: var(--primary-color);">PC Builder</a>
134:         <a href="about.html" class="mobile-nav-link">About Us</a>
135:         <a href="contact.html" class="mobile-nav-link">Contact & Support</a>
136:       </div>
137:     </div>
138:   </div>
139: 
140:   <!-- ================= SEARCH MODAL ================= -->
141:   <div class="search-modal-overlay" id="search-modal-overlay">
142:     <div class="search-modal">
143:       <div class="search-input-wrapper">
144:         <input type="text" id="global-search-input" placeholder="Search hardware catalog...">
145:         <button type="button" class="btn-icon" id="search-modal-close">✕</button>
146:       </div>
147:       <div class="search-results-container" id="search-modal-results"></div>
148:     </div>
149:   </div>
150: 
151:   <!-- ================= MAIN CONTENT ================= -->
152:   <main>
153: 
154:   </main>
155: 
156:   <!-- ================= SHARED FOOTER ================= -->
157:   <footer class="site-footer">
158:     <div class="container">
159:       <div class="footer-top">
160:         <div class="footer-brand">
161:           <a href="../index.html" class="footer-brand-logo" aria-label="TechVault Home">
162:             <img src="../assets/images/logo-light.png" alt="TechVault Logo" class="footer-logo-image" onerror="this.src='../assets/images/logo.png'; this.style.filter='brightness(0) invert(1)';">
163:             <span class="brand-title footer-brand-fallback" style="color: #FFFFFF;"><span>Tech</span>Vault</span>
164:           </a>
165:           <p>Verified gaming hardware, custom rigs, and tournament peripherals with nationwide official warranty.</p>
166:         </div>
167:         <div>
168:           <h4 class="footer-col-title">Shop Hardware</h4>
169:           <ul class="footer-links">
170:             <li><a href="gpus.html" class="footer-link">Graphics Cards (GPUs)</a></li>
171:             <li><a href="processors.html" class="footer-link">Processors (CPUs)</a></li>
172:             <li><a href="peripherals.html" class="footer-link">Keyboards & Mice</a></li>
173:             <li><a href="pc-builder.html" class="footer-link">Custom PC Builder</a></li>
174:           </ul>
175:         </div>
176:         <div>
177:           <h4 class="footer-col-title">Customer Support</h4>
178:           <ul class="footer-links">
179:             <li><a href="contact.html" class="footer-link">Warranty Lookup Tool</a></li>
180:             <li><a href="contact.html" class="footer-link">Support & RMA Desk</a></li>
181:             <li><a href="contact.html#faqs" class="footer-link">Hardware FAQs</a></li>
182:           </ul>
183:         </div>
184:         <div>
185:           <h4 class="footer-col-title">Academic Showcase</h4>
186:           <p style="font-size: 0.85rem; color: #94A3B8;">Built by TechVault Team for University Web Development Coursework.</p>
187:         </div>
188:       </div>
189:       <div class="footer-bottom">
190:         <div class="container" style="padding: 0;">
191:           <div class="footer-credit">© 2026 TechVault Pakistan. Academic Showcase.</div>
192:           <div class="footer-disclosure">* Product visuals curated for university coursework purposes.</div>
193:         </div>
194:       </div>
195:     </div>
196:   </footer>
197: 
198:   <div class="toast-container" id="toast-container"></div>
199:   <script src="../js/data.js"></script>
200:   <script src="../js/main.js"></script>
201: </body>
202: </html>
``````
</details>

<details><summary>Step 15 (GENERIC) Details</summary>

``````
Created At: 2026-11-30T16:09:46+05:00
Completed At: 2026-11-30T16:09:46+05:00
Created At: 2026-11-30T16:09:46+05:00
Completed At: 2026-11-30T16:09:46+05:00
Showing lines 1-202 of 202
1: <!DOCTYPE html>
2: <html lang="en">
3: <head>
4:   <meta charset="UTF-8">
5:   <meta name="viewport" content="width=device-width, initial-scale=1.0">
6:   <title>About Us | TechVault — Precision Hardware & Custom PC Engineering</title>
7:   <meta name="description" content="Discover TechVault's brand philosophy, our 24-hour thermal burn-in standards, store milestones, and nationwide experience centers in Islamabad, Lahore, and Karachi.">
8:   
9:   <link rel="icon" type="image/png" href="../assets/images/logo.png">
10:   <link rel="stylesheet" href="../css/style.css">
11:   <link rel="stylesheet" href="../css/pages.css">
12: </head>
13: <body>
14: 
15:   <!-- ================= ANNOUNCEMENT BAR ================= -->
16:   <aside class="announcement-bar" role="region" aria-label="Announcement">
17:     <div class="container">
18:       <div class="announcement-text">
19:         <span class="announcement-badge">CAMPUS HUB</span>
20:         <span id="announcement-dynamic-text">Free express shipping on PC builds over PKR 25,000 • 2-Year Official Brand Warranty</span>
21:       </div>
22:       <div class="announcement-contact">
23:         <span>Helpline: <a href="tel:+924235789911" class="dynamic-phone-link">+92 (0) 42 3578 9911</a></span>
24:         <span>•</span>
25:         <a href="contact.html">Store Locator</a>
26:       </div>
27:     </div>
28:   </aside>
29: 
30:   <!-- ================= STICKY NAVBAR ================= -->
31:   <header class="site-header">
32:     <div class="container">
33:       <nav class="navbar" aria-label="Main Navigation">
34:         
35:         <a href="../index.html" class="brand-logo-link" aria-label="TechVault Home">
36:           <img src="../assets/images/logo.png" alt="TechVault Logo" class="brand-logo-image" onerror="this.style.display='none'; if(this.nextElementSibling) this.nextElementSibling.style.display='flex';">
37:           <div class="brand-text-fallback">
38:             <span class="brand-title"><span>Tech</span>Vault</span>
39:             <span class="brand-sub">Gaming Gear & PC Parts</span>
40:           </div>
41:         </a>
42: 
43:         <ul class="nav-menu">
44:           <li class="nav-item">
45:             <a href="../index.html" class="nav-link">Home</a>
46:           </li>
47:           <li class="nav-item has-dropdown">
48:             <a href="gpus.html" class="nav-link">
49:               Shop Hardware
50:               <svg class="dropdown-arrow" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m6 9 6 6 6-6"/></svg>
51:             </a>
52:             <div class="dropdown-menu">
53:               <a href="gpus.html" class="dropdown-item">Graphics Cards (GPUs)</a>
54:               <a href="processors.html" class="dropdown-item">Processors (CPUs)</a>
55:               <a href="peripherals.html" class="dropdown-item">Keyboards & Mice</a>
56:               <a href="monitors.html" class="dropdown-item">Gaming Monitors</a>
57:               <a href="pc-builder.html" class="dropdown-item" style="color: var(--primary-color); font-weight: 600;">Custom PC Builder</a>
58:             </div>
59:           </li>
60:           <li class="nav-item">
61:             <a href="about.html" class="nav-link">About Us</a>
62:           </li>
63:           <li class="nav-item">
64:             <a href="contact.html" class="nav-link">Contact & Support</a>
65:           </li>
66:         </ul>
67: 
68:         <div class="nav-actions">
69:           <button type="button" class="nav-action-btn search-trigger-btn" aria-label="Search">
70:             <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
71:           </button>
72:           <a href="contact.html" class="nav-action-btn" aria-label="Account">
73:             <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
74:           </a>
75:           <button type="button" class="nav-action-btn cart-btn cart-trigger-btn" aria-label="Cart">
76:             <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/></svg>
77:             <span class="cart-count-badge" style="display: none;">0</span>
78:           </button>
79:           <button type="button" class="mobile-menu-toggle" id="mobile-menu-toggle" aria-label="Menu">
80:             <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>
81:           </button>
82:         </div>
83: 
84:       </nav>
85:     </div>
86:   </header>
87: 
88:   <!-- ================= SLIDE-OVER CART DRAWER ================= -->
89:   <div class="cart-drawer-overlay" id="cart-drawer-overlay">
90:     <div class="cart-drawer">
91:       <div class="cart-drawer-header">
92:         <h3 class="cart-drawer-title">Your Hardware Cart</h3>
93:         <button type="button" class="cart-drawer-close" id="cart-drawer-close">✕</button>
94:       </div>
95:       <div class="cart-shipping-meter">
96:         <div class="shipping-meter-text" id="shipping-meter-status">Add PKR 25,000 for Free Express Delivery!</div>
97:         <div class="shipping-progress-bg">
98:           <div class="shipping-progress-fill" id="shipping-meter-bar"></div>
99:         </div>
100:       </div>
101:       <div class="cart-drawer-body">
102:         <div class="cart-empty-state" id="cart-drawer-empty">
103:           <h4>Your cart is empty</h4>
104:           <p>Explore our catalog to add gaming components.</p>
105:           <a href="../index.html#featured-products" class="btn btn-primary btn-sm">Explore Gear</a>
106:         </div>
107:         <div id="cart-drawer-items"></div>
108:       </div>
109:       <div class="cart-drawer-footer" id="cart-drawer-footer" style="display: none;">
110:         <div class="cart-subtotal-row">
111:           <span>Subtotal</span>
112:           <span class="cart-subtotal-amount" id="cart-drawer-subtotal">PKR 0</span>
113:         </div>
114:         <button type="button" class="btn btn-primary btn-block btn-lg" id="cart-drawer-checkout">Checkout</button>
115:         <button type="button" class="btn btn-outline btn-block btn-sm" id="cart-drawer-clear" style="margin-top: 0.5rem;">Clear</button>
116:       </div>
117:     </div>
118:   </div>
119: 
120:   <!-- ================= MOBILE DRAWER ================= -->
121:   <div class="mobile-drawer-overlay" id="mobile-drawer-overlay">
122:     <div class="mobile-drawer">
123:       <div class="mobile-drawer-header">
124:         <span class="brand-title"><span>Tech</span>Vault</span>
125:         <button type="button" class="btn-icon" id="mobile-drawer-close">✕</button>
126:       </div>
127:       <div class="mobile-drawer-nav">
128:         <a href="../index.html" class="mobile-nav-link">Home</a>
129:         <a href="gpus.html" class="mobile-nav-link">Graphics Cards</a>
130:         <a href="processors.html" class="mobile-nav-link">Processors</a>
131:         <a href="peripherals.html" class="mobile-nav-link">Peripherals</a>
132:         <a href="monitors.html" class="mobile-nav-link">Monitors</a>
133:         <a href="pc-builder.html" class="mobile-nav-link" style="color: var(--primary-color);">PC Builder</a>
134:         <a href="about.html" class="mobile-nav-link">About Us</a>
135:         <a href="contact.html" class="mobile-nav-link">Contact & Support</a>
136:       </div>
137:     </div>
138:   </div>
139: 
140:   <!-- ================= SEARCH MODAL ================= -->
141:   <div class="search-modal-overlay" id="search-modal-overlay">
142:     <div class="search-modal">
143:       <div class="search-input-wrapper">
144:         <input type="text" id="global-search-input" placeholder="Search hardware catalog...">
145:         <button type="button" class="btn-icon" id="search-modal-close">✕</button>
146:       </div>
147:       <div class="search-results-container" id="search-modal-results"></div>
148:     </div>
149:   </div>
150: 
151:   <!-- ================= MAIN CONTENT ================= -->
152:   <main>
153: 
154:   </main>
155: 
156:   <!-- ================= SHARED FOOTER ================= -->
157:   <footer class="site-footer">
158:     <div class="container">
159:       <div class="footer-top">
160:         <div class="footer-brand">
161:           <a href="../index.html" class="footer-brand-logo" aria-label="TechVault Home">
162:             <img src="../assets/images/logo-light.png" alt="TechVault Logo" class="footer-logo-image" onerror="this.src='../assets/images/logo.png'; this.style.filter='brightness(0) invert(1)';">
163:             <span class="brand-title footer-brand-fallback" style="color: #FFFFFF;"><span>Tech</span>Vault</span>
164:           </a>
165:           <p>Verified gaming hardware, custom rigs, and tournament peripherals with nationwide official warranty.</p>
166:         </div>
167:         <div>
168:           <h4 class="footer-col-title">Shop Hardware</h4>
169:           <ul class="footer-links">
170:             <li><a href="gpus.html" class="footer-link">Graphics Cards (GPUs)</a></li>
171:             <li><a href="processors.html" class="footer-link">Processors (CPUs)</a></li>
172:             <li><a href="peripherals.html" class="footer-link">Keyboards & Mice</a></li>
173:             <li><a href="pc-builder.html" class="footer-link">Custom PC Builder</a></li>
174:           </ul>
175:         </div>
176:         <div>
177:           <h4 class="footer-col-title">Customer Support</h4>
178:           <ul class="footer-links">
179:             <li><a href="contact.html" class="footer-link">Warranty Lookup Tool</a></li>
180:             <li><a href="contact.html" class="footer-link">Support & RMA Desk</a></li>
181:             <li><a href="contact.html#faqs" class="footer-link">Hardware FAQs</a></li>
182:           </ul>
183:         </div>
184:         <div>
185:           <h4 class="footer-col-title">Academic Showcase</h4>
186:           <p style="font-size: 0.85rem; color: #94A3B8;">Built by TechVault Team for University Web Development Coursework.</p>
187:         </div>
188:       </div>
189:       <div class="footer-bottom">
190:         <div class="container" style="padding: 0;">
191:           <div class="footer-credit">© 2026 TechVault Pakistan. Academic Showcase.</div>
192:           <div class="footer-disclosure">* Product visuals curated for university coursework purposes.</div>
193:         </div>
194:       </div>
195:     </div>
196:   </footer>
197: 
198:   <div class="toast-container" id="toast-container"></div>
199:   <script src="../js/data.js"></script>
200:   <script src="../js/main.js"></script>
201: </body>
202: </html>
``````
</details>

<details><summary>Step 16 (GENERIC) Details</summary>

``````
Created At: 2026-11-30T16:09:46+05:00
Completed At: 2026-11-30T16:09:46+05:00
Created At: 2026-11-30T16:09:46+05:00
Completed At: 2026-11-30T16:09:46+05:00
Showing lines 1-191 of 191
1: <!DOCTYPE html>
2: <html lang="en">
3: <head>
4:   <meta charset="UTF-8">
5:   <meta name="viewport" content="width=device-width, initial-scale=1.0">
6:   <title>Graphics Cards (GPUs) | TechVault — Gaming Gear & PC Parts</title>
7:   <meta name="description" content="Shop official distributor warranty NVIDIA RTX 40-Series and AMD Radeon graphics cards with nationwide express delivery.">
8:   <link rel="icon" type="image/png" href="../assets/images/logo.png">
9:   <link rel="stylesheet" href="../css/style.css">
10:   <link rel="stylesheet" href="../css/pages.css">
11: </head>
12: <body>
13: 
14:   <!-- ================= ANNOUNCEMENT BAR ================= -->
15:   <aside class="announcement-bar" role="region" aria-label="Announcement">
16:     <div class="container">
17:       <div class="announcement-text">
18:         <span class="announcement-badge">GPU LINEUP</span>
19:         <span id="announcement-dynamic-text">Free express shipping on PC builds over PKR 25,000 • 2-Year Official Brand Warranty</span>
20:       </div>
21:       <div class="announcement-contact">
22:         <span>Helpline: <a href="tel:+924235789911" class="dynamic-phone-link">+92 (0) 42 3578 9911</a></span>
23:       </div>
24:     </div>
25:   </aside>
26: 
27:   <!-- ================= STICKY NAVBAR ================= -->
28:   <header class="site-header">
29:     <div class="container">
30:       <nav class="navbar" aria-label="Main Navigation">
31:         <a href="../index.html" class="brand-logo-link" aria-label="TechVault Home">
32:           <img src="../assets/images/logo.png" alt="TechVault Logo" class="brand-logo-image" onerror="this.style.display='none'; if(this.nextElementSibling) this.nextElementSibling.style.display='flex';">
33:           <div class="brand-text-fallback">
34:             <span class="brand-title"><span>Tech</span>Vault</span>
35:             <span class="brand-sub">Gaming Gear & PC Parts</span>
36:           </div>
37:         </a>
38: 
39:         <ul class="nav-menu">
40:           <li class="nav-item"><a href="../index.html" class="nav-link">Home</a></li>
41:           <li class="nav-item has-dropdown">
42:             <a href="gpus.html" class="nav-link active">
43:               Shop Hardware
44:               <svg class="dropdown-arrow" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m6 9 6 6 6-6"/></svg>
45:             </a>
46:             <div class="dropdown-menu">
47:               <a href="gpus.html" class="dropdown-item">Graphics Cards (GPUs)</a>
48:               <a href="processors.html" class="dropdown-item">Processors (CPUs)</a>
49:               <a href="peripherals.html" class="dropdown-item">Keyboards & Mice</a>
50:               <a href="monitors.html" class="dropdown-item">Gaming Monitors</a>
51:               <a href="pc-builder.html" class="dropdown-item" style="color: var(--primary-color); font-weight: 600;">Custom PC Builder</a>
52:             </div>
53:           </li>
54:           <li class="nav-item"><a href="about.html" class="nav-link">About Us</a></li>
55:           <li class="nav-item"><a href="contact.html" class="nav-link">Contact & Support</a></li>
56:         </ul>
57: 
58:         <div class="nav-actions">
59:           <button type="button" class="nav-action-btn search-trigger-btn" aria-label="Search"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg></button>
60:           <a href="contact.html" class="nav-action-btn" aria-label="Account"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg></a>
61:           <button type="button" class="nav-action-btn cart-btn cart-trigger-btn" aria-label="Cart"><svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/></svg><span class="cart-count-badge" style="display: none;">0</span></button>
62:           <button type="button" class="mobile-menu-toggle" id="mobile-menu-toggle" aria-label="Menu"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg></button>
63:         </div>
64:       </nav>
65:     </div>
66:   </header>
67: 
68:   <!-- ================= SLIDE-OVER CART DRAWER ================= -->
69:   <div class="cart-drawer-overlay" id="cart-drawer-overlay">
70:     <div class="cart-drawer">
71:       <div class="cart-drawer-header">
72:         <h3 class="cart-drawer-title">Your Hardware Cart</h3>
73:         <button type="button" class="cart-drawer-close" id="cart-drawer-close">✕</button>
74:       </div>
75:       <div class="cart-shipping-meter">
76:         <div class="shipping-meter-text" id="shipping-meter-status">Add PKR 25,000 for Free Express Delivery!</div>
77:         <div class="shipping-progress-bg"><div class="shipping-progress-fill" id="shipping-meter-bar"></div></div>
78:       </div>
79:       <div class="cart-drawer-body">
80:         <div class="cart-empty-state" id="cart-drawer-empty">
81:           <h4>Your cart is empty</h4>
82:           <p>Explore graphics cards to build your dream rig.</p>
83:           <a href="../index.html#featured-products" class="btn btn-primary btn-sm">Explore Gear</a>
84:         </div>
85:         <div id="cart-drawer-items"></div>
86:       </div>
87:       <div class="cart-drawer-footer" id="cart-drawer-footer" style="display: none;">
88:         <div class="cart-subtotal-row">
89:           <span>Subtotal</span>
90:           <span class="cart-subtotal-amount" id="cart-drawer-subtotal">PKR 0</span>
91:         </div>
92:         <button type="button" class="btn btn-primary btn-block btn-lg" id="cart-drawer-checkout">Checkout</button>
93:       </div>
94:     </div>
95:   </div>
96: 
97:   <!-- ================= SEARCH MODAL ================= -->
98:   <div class="search-modal-overlay" id="search-modal-overlay">
99:     <div class="search-modal">
100:       <div class="search-input-wrapper">
101:         <input type="text" id="global-search-input" placeholder="Search graphics cards...">
102:         <button type="button" class="btn-icon" id="search-modal-close">✕</button>
103:       </div>
104:       <div class="search-results-container" id="search-modal-results"></div>
105:     </div>
106:   </div>
107: 
108:   <!-- ================= MAIN CONTENT ================= -->
109:   <main>
110:     <section class="page-hero">
111:       <div class="container">
112:         <span class="section-tag">Dedicated Category • Member 2 Workspace</span>
113:         <h1 class="page-hero-title">Graphics Cards & Dedicated Accelerators</h1>
114:         <p class="page-hero-sub">
115:           Experience uncompromising 4K rasterization and ultra-efficient DLSS 3.5 frame generation with ASUS ROG, MSI Gaming Trio, and Zotac AMP editions.
116:         </p>
117:       </div>
118:     </section>
119: 
120:     <section class="section">
121:       <div class="container">
122:         <div class="products-grid">
123:           
124:           <article class="product-card card-hover">
125:             <div class="product-thumb-wrapper">
126:               <span class="badge badge-sale product-badge-tag">Top Seller</span>
127:               <img src="https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&w=800&q=80" alt="RTX 4080 Super" class="product-img">
128:               <div class="product-quick-specs">16GB GDDR6X • Triple Axial Fan</div>
129:             </div>
130:             <div class="product-body">
131:               <span class="product-brand">ASUS ROG Strix</span>
132:               <h3 class="product-title">NVIDIA GeForce RTX 4080 Super 16GB OC Edition</h3>
133:               <div class="product-rating-row">
134:                 <div class="stars-container">★★★★★</div>
135:                 <span class="rating-count">(142)</span>
136:               </div>
137:               <div class="product-card-footer">
138:                 <div class="product-price-box">
139:                   <span class="product-price-current">PKR 289,999</span>
140:                   <span class="product-price-orig">PKR 325,000</span>
141:                 </div>
142:                 <button type="button" class="btn btn-primary btn-sm btn-add-cart" onclick="addToCart(1, 1)">Add</button>
143:               </div>
144:             </div>
145:           </article>
146: 
147:           <article class="product-card card-hover">
148:             <div class="product-thumb-wrapper">
149:               <span class="badge badge-new product-badge-tag">Flagship</span>
150:               <img src="https://images.unsplash.com/photo-1591488320449-011701bb6704?auto=format&fit=crop&w=800&q=80" alt="RTX 4090" class="product-img">
151:               <div class="product-quick-specs">24GB GDDR6X • Vapor Chamber</div>
152:             </div>
153:             <div class="product-body">
154:               <span class="product-brand">MSI Suprim X</span>
155:               <h3 class="product-title">NVIDIA GeForce RTX 4090 24GB Liquid / Air OC</h3>
156:               <div class="product-rating-row">
157:                 <div class="stars-container">★★★★★</div>
158:                 <span class="rating-count">(98)</span>
159:               </div>
160:               <div class="product-card-footer">
161:                 <div class="product-price-box">
162:                   <span class="product-price-current">PKR 545,000</span>
163:                   <span class="product-price-orig">PKR 580,000</span>
164:                 </div>
165:                 <button type="button" class="btn btn-primary btn-sm btn-add-cart" onclick="showToast('Added RTX 4090 24GB to cart.', 'success');">Add</button>
166:               </div>
167:             </div>
168:           </article>
169: 
170:         </div>
171:       </div>
172:     </section>
173:   </main>
174: 
175:   <footer class="site-footer">
176:     <div class="container">
177:       <div class="footer-bottom">
178:         <div class="container" style="padding: 0;">
179:           <div class="footer-credit">© 2026 TechVault Pakistan. Shared Architecture by Member 1.</div>
180:           <div class="footer-disclosure">* Academic Showcase Note: Curated for university coursework purposes.</div>
181:         </div>
182:       </div>
183:     </div>
184:   </footer>
185: 
186:   <div class="toast-container" id="toast-container"></div>
187:   <script src="../js/data.js"></script>
188:   <script src="../js/main.js"></script>
189: </body>
190: </html>
191: 
``````
</details>

### Assistant Turn [Step 17 | 2026-11-30T11:09:46Z]

**Tool Calls:**
- `read_file`: `{"EndLine":160,"Path":"C:\\Users\\Nadeem Iqbal\\Downloads\\TechVault-Website\\TechVault-Website\\pages\\products.html","StartLine":1}`
- `read_file`: `{"EndLine":160,"Path":"C:\\Users\\Nadeem Iqbal\\Downloads\\TechVault-Website\\TechVault-Website\\pages\\wishlist.html","StartLine":1}`
- `read_file`: `{"EndLine":160,"Path":"C:\\Users\\Nadeem Iqbal\\Downloads\\TechVault-Website\\TechVault-Website\\pages\\about.html","StartLine":1}`
- `read_file`: `{"EndLine":160,"Path":"C:\\Users\\Nadeem Iqbal\\Downloads\\TechVault-Website\\TechVault-Website\\index.html","StartLine":1}`

<details><summary>Step 18 (GENERIC) Details</summary>

``````
Created At: 2026-11-30T16:09:55+05:00
Completed At: 2026-11-30T16:09:55+05:00
Created At: 2026-11-30T16:09:55+05:00
Completed At: 2026-11-30T16:09:55+05:00
Showing lines 1-160 of 202
1: <!DOCTYPE html>
2: <html lang="en">
3: <head>
4:   <meta charset="UTF-8">
5:   <meta name="viewport" content="width=device-width, initial-scale=1.0">
6:   <title>About Us | TechVault — Precision Hardware & Custom PC Engineering</title>
7:   <meta name="description" content="Discover TechVault's brand philosophy, our 24-hour thermal burn-in standards, store milestones, and nationwide experience centers in Islamabad, Lahore, and Karachi.">
8:   
9:   <link rel="icon" type="image/png" href="../assets/images/logo.png">
10:   <link rel="stylesheet" href="../css/style.css">
11:   <link rel="stylesheet" href="../css/pages.css">
12: </head>
13: <body>
14: 
15:   <!-- ================= ANNOUNCEMENT BAR ================= -->
16:   <aside class="announcement-bar" role="region" aria-label="Announcement">
17:     <div class="container">
18:       <div class="announcement-text">
19:         <span class="announcement-badge">CAMPUS HUB</span>
20:         <span id="announcement-dynamic-text">Free express shipping on PC builds over PKR 25,000 • 2-Year Official Brand Warranty</span>
21:       </div>
22:       <div class="announcement-contact">
23:         <span>Helpline: <a href="tel:+924235789911" class="dynamic-phone-link">+92 (0) 42 3578 9911</a></span>
24:         <span>•</span>
25:         <a href="contact.html">Store Locator</a>
26:       </div>
27:     </div>
28:   </aside>
29: 
30:   <!-- ================= STICKY NAVBAR ================= -->
31:   <header class="site-header">
32:     <div class="container">
33:       <nav class="navbar" aria-label="Main Navigation">
34:         
35:         <a href="../index.html" class="brand-logo-link" aria-label="TechVault Home">
36:           <img src="../assets/images/logo.png" alt="TechVault Logo" class="brand-logo-image" onerror="this.style.display='none'; if(this.nextElementSibling) this.nextElementSibling.style.display='flex';">
37:           <div class="brand-text-fallback">
38:             <span class="brand-title"><span>Tech</span>Vault</span>
39:             <span class="brand-sub">Gaming Gear & PC Parts</span>
40:           </div>
41:         </a>
42: 
43:         <ul class="nav-menu">
44:           <li class="nav-item">
45:             <a href="../index.html" class="nav-link">Home</a>
46:           </li>
47:           <li class="nav-item has-dropdown">
48:             <a href="gpus.html" class="nav-link">
49:               Shop Hardware
50:               <svg class="dropdown-arrow" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m6 9 6 6 6-6"/></svg>
51:             </a>
52:             <div class="dropdown-menu">
53:               <a href="gpus.html" class="dropdown-item">Graphics Cards (GPUs)</a>
54:               <a href="processors.html" class="dropdown-item">Processors (CPUs)</a>
55:               <a href="peripherals.html" class="dropdown-item">Keyboards & Mice</a>
56:               <a href="monitors.html" class="dropdown-item">Gaming Monitors</a>
57:               <a href="pc-builder.html" class="dropdown-item" style="color: var(--primary-color); font-weight: 600;">Custom PC Builder</a>
58:             </div>
59:           </li>
60:           <li class="nav-item">
61:             <a href="about.html" class="nav-link">About Us</a>
62:           </li>
63:           <li class="nav-item">
64:             <a href="contact.html" class="nav-link">Contact & Support</a>
65:           </li>
66:         </ul>
67: 
68:         <div class="nav-actions">
69:           <button type="button" class="nav-action-btn search-trigger-btn" aria-label="Search">
70:             <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
71:           </button>
72:           <a href="contact.html" class="nav-action-btn" aria-label="Account">
73:             <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
74:           </a>
75:           <button type="button" class="nav-action-btn cart-btn cart-trigger-btn" aria-label="Cart">
76:             <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/></svg>
77:             <span class="cart-count-badge" style="display: none;">0</span>
78:           </button>
79:           <button type="button" class="mobile-menu-toggle" id="mobile-menu-toggle" aria-label="Menu">
80:             <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>
81:           </button>
82:         </div>
83: 
84:       </nav>
85:     </div>
86:   </header>
87: 
88:   <!-- ================= SLIDE-OVER CART DRAWER ================= -->
89:   <div class="cart-drawer-overlay" id="cart-drawer-overlay">
90:     <div class="cart-drawer">
91:       <div class="cart-drawer-header">
92:         <h3 class="cart-drawer-title">Your Hardware Cart</h3>
93:         <button type="button" class="cart-drawer-close" id="cart-drawer-close">✕</button>
94:       </div>
95:       <div class="cart-shipping-meter">
96:         <div class="shipping-meter-text" id="shipping-meter-status">Add PKR 25,000 for Free Express Delivery!</div>
97:         <div class="shipping-progress-bg">
98:           <div class="shipping-progress-fill" id="shipping-meter-bar"></div>
99:         </div>
100:       </div>
101:       <div class="cart-drawer-body">
102:         <div class="cart-empty-state" id="cart-drawer-empty">
103:           <h4>Your cart is empty</h4>
104:           <p>Explore our catalog to add gaming components.</p>
105:           <a href="../index.html#featured-products" class="btn btn-primary btn-sm">Explore Gear</a>
106:         </div>
107:         <div id="cart-drawer-items"></div>
108:       </div>
109:       <div class="cart-drawer-footer" id="cart-drawer-footer" style="display: none;">
110:         <div class="cart-subtotal-row">
111:           <span>Subtotal</span>
112:           <span class="cart-subtotal-amount" id="cart-drawer-subtotal">PKR 0</span>
113:         </div>
114:         <button type="button" class="btn btn-primary btn-block btn-lg" id="cart-drawer-checkout">Checkout</button>
115:         <button type="button" class="btn btn-outline btn-block btn-sm" id="cart-drawer-clear" style="margin-top: 0.5rem;">Clear</button>
116:       </div>
117:     </div>
118:   </div>
119: 
120:   <!-- ================= MOBILE DRAWER ================= -->
121:   <div class="mobile-drawer-overlay" id="mobile-drawer-overlay">
122:     <div class="mobile-drawer">
123:       <div class="mobile-drawer-header">
124:         <span class="brand-title"><span>Tech</span>Vault</span>
125:         <button type="button" class="btn-icon" id="mobile-drawer-close">✕</button>
126:       </div>
127:       <div class="mobile-drawer-nav">
128:         <a href="../index.html" class="mobile-nav-link">Home</a>
129:         <a href="gpus.html" class="mobile-nav-link">Graphics Cards</a>
130:         <a href="processors.html" class="mobile-nav-link">Processors</a>
131:         <a href="peripherals.html" class="mobile-nav-link">Peripherals</a>
132:         <a href="monitors.html" class="mobile-nav-link">Monitors</a>
133:         <a href="pc-builder.html" class="mobile-nav-link" style="color: var(--primary-color);">PC Builder</a>
134:         <a href="about.html" class="mobile-nav-link">About Us</a>
135:         <a href="contact.html" class="mobile-nav-link">Contact & Support</a>
136:       </div>
137:     </div>
138:   </div>
139: 
140:   <!-- ================= SEARCH MODAL ================= -->
141:   <div class="search-modal-overlay" id="search-modal-overlay">
142:     <div class="search-modal">
143:       <div class="search-input-wrapper">
144:         <input type="text" id="global-search-input" placeholder="Search hardware catalog...">
145:         <button type="button" class="btn-icon" id="search-modal-close">✕</button>
146:       </div>
147:       <div class="search-results-container" id="search-modal-results"></div>
148:     </div>
149:   </div>
150: 
151:   <!-- ================= MAIN CONTENT ================= -->
152:   <main>
153: 
154:   </main>
155: 
156:   <!-- ================= SHARED FOOTER ================= -->
157:   <footer class="site-footer">
158:     <div class="container">
159:       <div class="footer-top">
160:         <div class="footer-brand">
``````
</details>

<details><summary>Step 19 (GENERIC) Details</summary>

``````
Created At: 2026-11-30T16:09:55+05:00
Completed At: 2026-11-30T16:09:55+05:00
Created At: 2026-11-30T16:09:55+05:00
Completed At: 2026-11-30T16:09:55+05:00
Showing lines 1-160 of 202
1: <!DOCTYPE html>
2: <html lang="en">
3: <head>
4:   <meta charset="UTF-8">
5:   <meta name="viewport" content="width=device-width, initial-scale=1.0">
6:   <title>About Us | TechVault — Precision Hardware & Custom PC Engineering</title>
7:   <meta name="description" content="Discover TechVault's brand philosophy, our 24-hour thermal burn-in standards, store milestones, and nationwide experience centers in Islamabad, Lahore, and Karachi.">
8:   
9:   <link rel="icon" type="image/png" href="../assets/images/logo.png">
10:   <link rel="stylesheet" href="../css/style.css">
11:   <link rel="stylesheet" href="../css/pages.css">
12: </head>
13: <body>
14: 
15:   <!-- ================= ANNOUNCEMENT BAR ================= -->
16:   <aside class="announcement-bar" role="region" aria-label="Announcement">
17:     <div class="container">
18:       <div class="announcement-text">
19:         <span class="announcement-badge">CAMPUS HUB</span>
20:         <span id="announcement-dynamic-text">Free express shipping on PC builds over PKR 25,000 • 2-Year Official Brand Warranty</span>
21:       </div>
22:       <div class="announcement-contact">
23:         <span>Helpline: <a href="tel:+924235789911" class="dynamic-phone-link">+92 (0) 42 3578 9911</a></span>
24:         <span>•</span>
25:         <a href="contact.html">Store Locator</a>
26:       </div>
27:     </div>
28:   </aside>
29: 
30:   <!-- ================= STICKY NAVBAR ================= -->
31:   <header class="site-header">
32:     <div class="container">
33:       <nav class="navbar" aria-label="Main Navigation">
34:         
35:         <a href="../index.html" class="brand-logo-link" aria-label="TechVault Home">
36:           <img src="../assets/images/logo.png" alt="TechVault Logo" class="brand-logo-image" onerror="this.style.display='none'; if(this.nextElementSibling) this.nextElementSibling.style.display='flex';">
37:           <div class="brand-text-fallback">
38:             <span class="brand-title"><span>Tech</span>Vault</span>
39:             <span class="brand-sub">Gaming Gear & PC Parts</span>
40:           </div>
41:         </a>
42: 
43:         <ul class="nav-menu">
44:           <li class="nav-item">
45:             <a href="../index.html" class="nav-link">Home</a>
46:           </li>
47:           <li class="nav-item has-dropdown">
48:             <a href="gpus.html" class="nav-link">
49:               Shop Hardware
50:               <svg class="dropdown-arrow" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m6 9 6 6 6-6"/></svg>
51:             </a>
52:             <div class="dropdown-menu">
53:               <a href="gpus.html" class="dropdown-item">Graphics Cards (GPUs)</a>
54:               <a href="processors.html" class="dropdown-item">Processors (CPUs)</a>
55:               <a href="peripherals.html" class="dropdown-item">Keyboards & Mice</a>
56:               <a href="monitors.html" class="dropdown-item">Gaming Monitors</a>
57:               <a href="pc-builder.html" class="dropdown-item" style="color: var(--primary-color); font-weight: 600;">Custom PC Builder</a>
58:             </div>
59:           </li>
60:           <li class="nav-item">
61:             <a href="about.html" class="nav-link">About Us</a>
62:           </li>
63:           <li class="nav-item">
64:             <a href="contact.html" class="nav-link">Contact & Support</a>
65:           </li>
66:         </ul>
67: 
68:         <div class="nav-actions">
69:           <button type="button" class="nav-action-btn search-trigger-btn" aria-label="Search">
70:             <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
71:           </button>
72:           <a href="contact.html" class="nav-action-btn" aria-label="Account">
73:             <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
74:           </a>
75:           <button type="button" class="nav-action-btn cart-btn cart-trigger-btn" aria-label="Cart">
76:             <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/></svg>
77:             <span class="cart-count-badge" style="display: none;">0</span>
78:           </button>
79:           <button type="button" class="mobile-menu-toggle" id="mobile-menu-toggle" aria-label="Menu">
80:             <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>
81:           </button>
82:         </div>
83: 
84:       </nav>
85:     </div>
86:   </header>
87: 
88:   <!-- ================= SLIDE-OVER CART DRAWER ================= -->
89:   <div class="cart-drawer-overlay" id="cart-drawer-overlay">
90:     <div class="cart-drawer">
91:       <div class="cart-drawer-header">
92:         <h3 class="cart-drawer-title">Your Hardware Cart</h3>
93:         <button type="button" class="cart-drawer-close" id="cart-drawer-close">✕</button>
94:       </div>
95:       <div class="cart-shipping-meter">
96:         <div class="shipping-meter-text" id="shipping-meter-status">Add PKR 25,000 for Free Express Delivery!</div>
97:         <div class="shipping-progress-bg">
98:           <div class="shipping-progress-fill" id="shipping-meter-bar"></div>
99:         </div>
100:       </div>
101:       <div class="cart-drawer-body">
102:         <div class="cart-empty-state" id="cart-drawer-empty">
103:           <h4>Your cart is empty</h4>
104:           <p>Explore our catalog to add gaming components.</p>
105:           <a href="../index.html#featured-products" class="btn btn-primary btn-sm">Explore Gear</a>
106:         </div>
107:         <div id="cart-drawer-items"></div>
108:       </div>
109:       <div class="cart-drawer-footer" id="cart-drawer-footer" style="display: none;">
110:         <div class="cart-subtotal-row">
111:           <span>Subtotal</span>
112:           <span class="cart-subtotal-amount" id="cart-drawer-subtotal">PKR 0</span>
113:         </div>
114:         <button type="button" class="btn btn-primary btn-block btn-lg" id="cart-drawer-checkout">Checkout</button>
115:         <button type="button" class="btn btn-outline btn-block btn-sm" id="cart-drawer-clear" style="margin-top: 0.5rem;">Clear</button>
116:       </div>
117:     </div>
118:   </div>
119: 
120:   <!-- ================= MOBILE DRAWER ================= -->
121:   <div class="mobile-drawer-overlay" id="mobile-drawer-overlay">
122:     <div class="mobile-drawer">
123:       <div class="mobile-drawer-header">
124:         <span class="brand-title"><span>Tech</span>Vault</span>
125:         <button type="button" class="btn-icon" id="mobile-drawer-close">✕</button>
126:       </div>
127:       <div class="mobile-drawer-nav">
128:         <a href="../index.html" class="mobile-nav-link">Home</a>
129:         <a href="gpus.html" class="mobile-nav-link">Graphics Cards</a>
130:         <a href="processors.html" class="mobile-nav-link">Processors</a>
131:         <a href="peripherals.html" class="mobile-nav-link">Peripherals</a>
132:         <a href="monitors.html" class="mobile-nav-link">Monitors</a>
133:         <a href="pc-builder.html" class="mobile-nav-link" style="color: var(--primary-color);">PC Builder</a>
134:         <a href="about.html" class="mobile-nav-link">About Us</a>
135:         <a href="contact.html" class="mobile-nav-link">Contact & Support</a>
136:       </div>
137:     </div>
138:   </div>
139: 
140:   <!-- ================= SEARCH MODAL ================= -->
141:   <div class="search-modal-overlay" id="search-modal-overlay">
142:     <div class="search-modal">
143:       <div class="search-input-wrapper">
144:         <input type="text" id="global-search-input" placeholder="Search hardware catalog...">
145:         <button type="button" class="btn-icon" id="search-modal-close">✕</button>
146:       </div>
147:       <div class="search-results-container" id="search-modal-results"></div>
148:     </div>
149:   </div>
150: 
151:   <!-- ================= MAIN CONTENT ================= -->
152:   <main>
153: 
154:   </main>
155: 
156:   <!-- ================= SHARED FOOTER ================= -->
157:   <footer class="site-footer">
158:     <div class="container">
159:       <div class="footer-top">
160:         <div class="footer-brand">
``````
</details>

<details><summary>Step 20 (GENERIC) Details</summary>

``````
Created At: 2026-11-30T16:09:55+05:00
Completed At: 2026-11-30T16:09:55+05:00
Created At: 2026-11-30T16:09:55+05:00
Completed At: 2026-11-30T16:09:55+05:00
Showing lines 1-160 of 372
1: <!DOCTYPE html>
2: <html lang="en">
3: <head>
4:   <meta charset="UTF-8">
5:   <meta name="viewport" content="width=device-width, initial-scale=1.0">
6:   <title>About Us | TechVault — Precision Hardware & Custom PC Engineering</title>
7:   <meta name="description" content="Discover TechVault's brand philosophy, our 24-hour thermal burn-in standards, store milestones, and nationwide experience centers in Islamabad, Lahore, and Karachi.">
8:   
9:   <link rel="icon" type="image/png" href="../assets/images/logo.png">
10:   <link rel="stylesheet" href="../css/style.css">
11:   <link rel="stylesheet" href="../css/pages.css">
12: </head>
13: <body>
14: 
15:   <!-- ================= ANNOUNCEMENT BAR ================= -->
16:   <aside class="announcement-bar" role="region" aria-label="Announcement">
17:     <div class="container">
18:       <div class="announcement-text">
19:         <span class="announcement-badge">CAMPUS HUB</span>
20:         <span id="announcement-dynamic-text">Free express shipping on PC builds over PKR 25,000 • 2-Year Official Brand Warranty</span>
21:       </div>
22:       <div class="announcement-contact">
23:         <span>Helpline: <a href="tel:+924235789911" class="dynamic-phone-link">+92 (0) 42 3578 9911</a></span>
24:         <span>•</span>
25:         <a href="contact.html">Store Locator</a>
26:       </div>
27:     </div>
28:   </aside>
29: 
30:   <!-- ================= STICKY NAVBAR ================= -->
31:   <header class="site-header">
32:     <div class="container">
33:       <nav class="navbar" aria-label="Main Navigation">
34:         
35:         <a href="../index.html" class="brand-logo-link" aria-label="TechVault Home">
36:           <img src="../assets/images/logo.png" alt="TechVault Logo" class="brand-logo-image" onerror="this.style.display='none'; if(this.nextElementSibling) this.nextElementSibling.style.display='flex';">
37:           <div class="brand-text-fallback">
38:             <span class="brand-title"><span>Tech</span>Vault</span>
39:             <span class="brand-sub">Gaming Gear & PC Parts</span>
40:           </div>
41:         </a>
42: 
43:         <ul class="nav-menu">
44:           <li class="nav-item">
45:             <a href="../index.html" class="nav-link">Home</a>
46:           </li>
47:           <li class="nav-item has-dropdown">
48:             <a href="gpus.html" class="nav-link">
49:               Shop Hardware
50:               <svg class="dropdown-arrow" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m6 9 6 6 6-6"/></svg>
51:             </a>
52:             <div class="dropdown-menu">
53:               <a href="gpus.html" class="dropdown-item">Graphics Cards (GPUs)</a>
54:               <a href="processors.html" class="dropdown-item">Processors (CPUs)</a>
55:               <a href="peripherals.html" class="dropdown-item">Keyboards & Mice</a>
56:               <a href="monitors.html" class="dropdown-item">Gaming Monitors</a>
57:               <a href="pc-builder.html" class="dropdown-item" style="color: var(--primary-color); font-weight: 600;">Custom PC Builder</a>
58:             </div>
59:           </li>
60:           <li class="nav-item">
61:             <a href="about.html" class="nav-link active">About Us</a>
62:           </li>
63:           <li class="nav-item">
64:             <a href="contact.html" class="nav-link">Contact & Support</a>
65:           </li>
66:         </ul>
67: 
68:         <div class="nav-actions">
69:           <button type="button" class="nav-action-btn search-trigger-btn" aria-label="Search">
70:             <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
71:           </button>
72:           <a href="contact.html" class="nav-action-btn" aria-label="Account">
73:             <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
74:           </a>
75:           <button type="button" class="nav-action-btn cart-btn cart-trigger-btn" aria-label="Cart">
76:             <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/></svg>
77:             <span class="cart-count-badge" style="display: none;">0</span>
78:           </button>
79:           <button type="button" class="mobile-menu-toggle" id="mobile-menu-toggle" aria-label="Menu">
80:             <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>
81:           </button>
82:         </div>
83: 
84:       </nav>
85:     </div>
86:   </header>
87: 
88:   <!-- ================= SLIDE-OVER CART DRAWER ================= -->
89:   <div class="cart-drawer-overlay" id="cart-drawer-overlay">
90:     <div class="cart-drawer">
91:       <div class="cart-drawer-header">
92:         <h3 class="cart-drawer-title">Your Hardware Cart</h3>
93:         <button type="button" class="cart-drawer-close" id="cart-drawer-close">✕</button>
94:       </div>
95:       <div class="cart-shipping-meter">
96:         <div class="shipping-meter-text" id="shipping-meter-status">Add PKR 25,000 for Free Express Delivery!</div>
97:         <div class="shipping-progress-bg">
98:           <div class="shipping-progress-fill" id="shipping-meter-bar"></div>
99:         </div>
100:       </div>
101:       <div class="cart-drawer-body">
102:         <div class="cart-empty-state" id="cart-drawer-empty">
103:           <h4>Your cart is empty</h4>
104:           <p>Explore our catalog to add gaming components.</p>
105:           <a href="../index.html#featured-products" class="btn btn-primary btn-sm">Explore Gear</a>
106:         </div>
107:         <div id="cart-drawer-items"></div>
108:       </div>
109:       <div class="cart-drawer-footer" id="cart-drawer-footer" style="display: none;">
110:         <div class="cart-subtotal-row">
111:           <span>Subtotal</span>
112:           <span class="cart-subtotal-amount" id="cart-drawer-subtotal">PKR 0</span>
113:         </div>
114:         <button type="button" class="btn btn-primary btn-block btn-lg" id="cart-drawer-checkout">Checkout</button>
115:         <button type="button" class="btn btn-outline btn-block btn-sm" id="cart-drawer-clear" style="margin-top: 0.5rem;">Clear</button>
116:       </div>
117:     </div>
118:   </div>
119: 
120:   <!-- ================= MOBILE DRAWER ================= -->
121:   <div class="mobile-drawer-overlay" id="mobile-drawer-overlay">
122:     <div class="mobile-drawer">
123:       <div class="mobile-drawer-header">
124:         <span class="brand-title"><span>Tech</span>Vault</span>
125:         <button type="button" class="btn-icon" id="mobile-drawer-close">✕</button>
126:       </div>
127:       <div class="mobile-drawer-nav">
128:         <a href="../index.html" class="mobile-nav-link">Home</a>
129:         <a href="gpus.html" class="mobile-nav-link">Graphics Cards</a>
130:         <a href="processors.html" class="mobile-nav-link">Processors</a>
131:         <a href="peripherals.html" class="mobile-nav-link">Peripherals</a>
132:         <a href="monitors.html" class="mobile-nav-link">Monitors</a>
133:         <a href="pc-builder.html" class="mobile-nav-link" style="color: var(--primary-color);">PC Builder</a>
134:         <a href="about.html" class="mobile-nav-link active">About Us</a>
135:         <a href="contact.html" class="mobile-nav-link">Contact & Support</a>
136:       </div>
137:     </div>
138:   </div>
139: 
140:   <!-- ================= SEARCH MODAL ================= -->
141:   <div class="search-modal-overlay" id="search-modal-overlay">
142:     <div class="search-modal">
143:       <div class="search-input-wrapper">
144:         <input type="text" id="global-search-input" placeholder="Search hardware catalog...">
145:         <button type="button" class="btn-icon" id="search-modal-close">✕</button>
146:       </div>
147:       <div class="search-results-container" id="search-modal-results"></div>
148:     </div>
149:   </div>
150: 
151:   <!-- ================= MAIN CONTENT ================= -->
152:   <main>
153:     
154:     <!-- SECTION 1: CLEAN EDITORIAL HERO -->
155:     <section class="editorial-hero">
156:       <div class="container">
157:         <div class="editorial-hero-grid">
158:           <div>
159:             <span class="section-tag">Brand Manifesto & Craft</span>
160:             <h1 class="hero-title" style="margin-bottom: 1.25rem;">
``````
</details>

<details><summary>Step 21 (GENERIC) Details</summary>

``````
Created At: 2026-11-30T16:09:55+05:00
Completed At: 2026-11-30T16:09:55+05:00
Created At: 2026-11-30T16:09:55+05:00
Completed At: 2026-11-30T16:09:55+05:00
Showing lines 1-160 of 851
1: <!DOCTYPE html>
2: <html lang="en">
3: <head>
4:   <meta charset="UTF-8">
5:   <meta name="viewport" content="width=device-width, initial-scale=1.0">
6:   <title>TechVault | Gaming Gear & PC Parts — Precision Hardware E-Commerce</title>
7:   <meta name="description" content="Shop high-performance graphics cards, processors, mechanical keyboards, precision mice, and custom gaming PC rigs with official brand warranty across Pakistan.">
8:   
9:   <!-- Favicon / Branding -->
10:   <link rel="icon" type="image/png" href="assets/images/logo.png">
11: 
12:   <!-- Core Stylesheets -->
13:   <link rel="stylesheet" href="css/style.css">
14:   <link rel="stylesheet" href="css/pages.css">
15: </head>
16: <body>
17: 
18:   <!-- ========================================================================
19:        SHARED COMPONENT 1: ANNOUNCEMENT BAR
20:        (Reusable across all 15 pages)
21:        ======================================================================== -->
22:   <aside class="announcement-bar" role="region" aria-label="Store Announcement">
23:     <div class="container">
24:       <div class="announcement-text">
25:         <span class="announcement-badge">FLASH SALE</span>
26:         <span id="announcement-dynamic-text">Free express shipping on PC builds over PKR 25,000 • 2-Year Official Brand Warranty</span>
27:       </div>
28:       <div class="announcement-contact">
29:         <span>Helpline: <a href="tel:+924235789911" class="dynamic-phone-link">+92 (0) 42 3578 9911</a></span>
30:         <span>•</span>
31:         <a href="pages/contact.html">Store Locator</a>
32:       </div>
33:     </div>
34:   </aside>
35: 
36:   <!-- ========================================================================
37:        SHARED COMPONENT 2: STICKY RESPONSIVE NAVBAR
38:        (Reusable across all 15 pages)
39:        ======================================================================== -->
40:   <header class="site-header">
41:     <div class="container">
42:       <nav class="navbar" aria-label="Main Navigation">
43:         
44:         <!-- Brand Logo (Configured for both image logo and typography fallback) -->
45:         <a href="index.html" class="brand-logo-link" aria-label="TechVault Home">
46:           <img src="assets/images/logo.png" alt="TechVault Gaming Gear & PC Parts" class="brand-logo-image" onerror="this.style.display='none'; if(this.nextElementSibling) this.nextElementSibling.style.display='flex';">
47:           <div class="brand-text-fallback">
48:             <span class="brand-title"><span>Tech</span>Vault</span>
49:             <span class="brand-sub">Gaming Gear & PC Parts</span>
50:           </div>
51:         </a>
52: 
53:         <!-- Desktop Navigation Menu -->
54:         <ul class="nav-menu">
55:           <li class="nav-item">
56:             <a href="index.html" class="nav-link active">Home</a>
57:           </li>
58:           
59:           <!-- Shop Dropdown Menu -->
60:           <li class="nav-item has-dropdown">
61:             <a href="pages/gpus.html" class="nav-link" aria-haspopup="true" aria-expanded="false">
62:               Shop Hardware
63:               <svg class="dropdown-arrow" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>
64:             </a>
65:             <div class="dropdown-menu" role="menu">
66:               <a href="pages/gpus.html" class="dropdown-item" role="menuitem">
67:                 <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="14" x="3" y="5" rx="2"/><path d="M7 15h4M15 15h2M7 9h10"/></svg>
68:                 Graphics Cards (GPUs)
69:               </a>
70:               <a href="pages/processors.html" class="dropdown-item" role="menuitem">
71:                 <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="16" height="16" x="4" y="4" rx="2"/><path d="M9 4v16M15 4v16M4 9h16M4 15h16"/></svg>
72:                 Processors (CPUs)
73:               </a>
74:               <a href="pages/peripherals.html" class="dropdown-item" role="menuitem">
75:                 <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="12" x="2" y="6" rx="2"/><path d="M6 12h.01M10 12h.01M14 12h.01M18 12h.01M8 15h8"/></svg>
76:                 Keyboards & Mice
77:               </a>
78:               <a href="pages/monitors.html" class="dropdown-item" role="menuitem">
79:                 <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="14" x="2" y="3" rx="2"/><line x1="8" x2="16" y1="21" y2="21"/><line x1="12" x2="12" y1="17" y2="21"/></svg>
80:                 Gaming Monitors
81:               </a>
82:               <a href="pages/pc-builder.html" class="dropdown-item" role="menuitem" style="border-top: 1px solid var(--border-light); margin-top: 0.25rem; padding-top: 0.75rem; color: var(--primary-color); font-weight: 600;">
83:                 <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>
84:                 Custom PC Builder Tool
85:               </a>
86:             </div>
87:           </li>
88: 
89:           <li class="nav-item">
90:             <a href="pages/about.html" class="nav-link">About Us</a>
91:           </li>
92:           <li class="nav-item">
93:             <a href="pages/contact.html" class="nav-link">Contact & Support</a>
94:           </li>
95:         </ul>
96: 
97:         <!-- Navbar Action Controls -->
98:         <div class="nav-actions">
99:           
100:           <!-- Instant Search Button -->
101:           <button type="button" class="nav-action-btn search-trigger-btn" aria-label="Open Instant Search">
102:             <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
103:           </button>
104: 
105:           <!-- Account Link -->
106:           <a href="pages/contact.html" class="nav-action-btn" aria-label="Customer Account Support">
107:             <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
108:           </a>
109: 
110:           <!-- Cart Slide-Over Trigger with Dynamic Badge -->
111:           <button type="button" class="nav-action-btn cart-btn cart-trigger-btn" aria-label="View Shopping Cart">
112:             <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/></svg>
113:             <span class="cart-count-badge" aria-label="Cart items count" style="display: none;">0</span>
114:           </button>
115: 
116:           <!-- Mobile Hamburger Toggle -->
117:           <button type="button" class="mobile-menu-toggle" id="mobile-menu-toggle" aria-label="Open Mobile Menu">
118:             <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>
119:           </button>
120:         </div>
121: 
122:       </nav>
123:     </div>
124:   </header>
125: 
126:   <!-- ========================================================================
127:        SHARED COMPONENT 3: SLIDE-OVER CART DRAWER
128:        (Synced with localStorage)
129:        ======================================================================== -->
130:   <div class="cart-drawer-overlay" id="cart-drawer-overlay" role="dialog" aria-modal="true" aria-label="Shopping Cart Drawer">
131:     <div class="cart-drawer">
132:       
133:       <!-- Cart Header -->
134:       <div class="cart-drawer-header">
135:         <h3 class="cart-drawer-title">
136:           <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/></svg>
137:           Your Hardware Cart
138:         </h3>
139:         <button type="button" class="cart-drawer-close" id="cart-drawer-close" aria-label="Close cart drawer">
140:           <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
141:         </button>
142:       </div>
143: 
144:       <!-- Free Shipping Meter -->
145:       <div class="cart-shipping-meter">
146:         <div class="shipping-meter-text" id="shipping-meter-status">
147:           Add <strong>PKR 25,000</strong> for Free Express Delivery!
148:         </div>
149:         <div class="shipping-progress-bg">
150:           <div class="shipping-progress-fill" id="shipping-meter-bar"></div>
151:         </div>
152:       </div>
153: 
154:       <!-- Cart Items Container -->
155:       <div class="cart-drawer-body">
156:         
157:         <!-- Empty State View -->
158:         <div class="cart-empty-state" id="cart-drawer-empty">
159:           <div class="cart-empty-icon">
160:             <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75"><circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/></svg>
``````
</details>

### Assistant Turn [Step 22 | 2026-11-30T11:09:55Z]

**Tool Calls:**
- `update_steps`: `{"steps":[{"status":"in_progress","title":"Build and verify components catalog page"},{"status":"pending","title":"Build and verify product detail page"},{"status":"pending","title":"Build and verify hardware comparison page"},{"status":"pending","title":"Run end-to-end and responsive checks"}]}`
- `run_command`: `{"CommandLine":"node -v; python --version; Get-Command msedge, chrome -ErrorAction SilentlyContinue | Select-Object Name, Source","WaitMsBeforeAsync":5000,"toolSummary":"Check available verification tools"}`

<details><summary>Step 23 (GENERIC) Details</summary>

``````
Created At: 2026-11-30T16:10:31+05:00
Completed At: 2026-11-30T16:10:32+05:00
Created At: 2026-11-30T16:10:31+05:00
Completed At: 2026-11-30T16:10:32+05:00
OK
``````
</details>

<details><summary>Step 24 (GENERIC) Details</summary>

``````
Created At: 2026-11-30T16:10:32+05:00
Completed At: 2026-11-30T16:10:47+05:00
Created At: 2026-11-30T16:10:32+05:00
Completed At: 2026-11-30T16:10:47+05:00
Command exited with code 1.

Command output:
node : The term 'node' is not recognized as the name of a cmdlet, function, script file, or operable 
program. Check the spelling of the name, or if a path was included, verify that the path is correct and 
try again.
At line:1 char:122
+ ...  [Console]::OutputEncoding = $OutputEncoding } catch {}; node -v; pyt ...
+                                                              ~~~~
    + CategoryInfo          : ObjectNotFound: (node:String) [], CommandNotFoundException
    + FullyQualifiedErrorId : CommandNotFoundException
 
Python was not found; run without arguments to install from the Microsoft Store, or disable this shortcut from Settings > Apps > Advanced app settings > App execution aliases.

``````
</details>

### Assistant Turn [Step 25 | 2026-11-30T11:10:47Z]

**Tool Calls:**
- `run_command`: `{"CommandLine":"Test-Path \"C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe\"; Test-Path \"C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe\"; Get-ChildItem \"C:\\Program Files*\" -ErrorAction SilentlyContinue | Select-Object Name","WaitMsBeforeAsync":5000,"toolSummary":"Check installed browsers and runtimes"}`

<details><summary>Step 26 (GENERIC) Details</summary>

``````
Created At: 2026-11-30T16:10:52+05:00
Completed At: 2026-11-30T16:10:57+05:00
Created At: 2026-11-30T16:10:52+05:00
Completed At: 2026-11-30T16:10:57+05:00
Command exited with code 0.

Command output:
True
True

Name               
----               
Program Files      
Program Files (x86)



``````
</details>

### Assistant Turn [Step 27 | 2026-11-30T11:10:57Z]

**Tool Calls:**
- `write_file`: `{"Content":"\u003c!DOCTYPE html\u003e\n\u003chtml lang=\"en\"\u003e\n\u003chead\u003e\n  \u003cmeta charset=\"UTF-8\"\u003e\n  \u003cmeta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"\u003e\n  \u003ctitle\u003ePC Components Catalog | TechVault — Gaming Gear \u0026amp; PC Parts\u003c/title\u003e\n  \u003cmeta name=\"description\" content=\"Browse TechVault\u0027s PC components catalog including graphics cards, processors, motherboards, RAM, storage, liquid coolers, and power supplies with prices in PKR.\"\u003e\n\n  \u003clink rel=\"icon\" type=\"image/png\" href=\"../assets/images/logo.png\"\u003e\n  \u003clink rel=\"stylesheet\" href=\"../css/style.css\"\u003e\n  \u003clink rel=\"stylesheet\" href=\"../css/pages.css\"\u003e\n\n  \u003cstyle\u003e\n    /* Page-specific styles for PC Components Catalog */\n    .catalog-hero {\n      background: linear-gradient(180deg, var(--bg-primary) 0%, var(--bg-secondary) 100%);\n      border-bottom: 1px solid var(--border-light);\n      padding: 2.75rem 0 2.25rem 0;\n    }\n\n    .catalog-breadcrumb {\n      display: flex;\n      align-items: center;\n      flex-wrap: wrap;\n      gap: 0.5rem;\n      font-size: 0.825rem;\n      color: var(--text-muted);\n      margin-bottom: 1rem;\n    }\n\n    .catalog-breadcrumb a:hover {\n      color: var(--primary-color);\n    }\n\n    .catalog-hero-top {\n      display: flex;\n      align-items: flex-end;\n      justify-content: space-between;\n      gap: 1.5rem;\n      flex-wrap: wrap;\n    }\n\n    .catalog-hero-title {\n      font-size: 2.25rem;\n      margin-bottom: 0.5rem;\n    }\n\n    .catalog-hero-sub {\n      color: var(--text-muted);\n      max-width: 680px;\n      font-size: 1rem;\n    }\n\n    .catalog-quick-links {\n      display: flex;\n      align-items: center;\n      gap: 0.75rem;\n      flex-wrap: wrap;\n    }\n\n    .compare-bar-pill {\n      display: inline-flex;\n      align-items: center;\n      gap: 0.5rem;\n      background-color: var(--primary-subtle);\n      color: var(--primary-color);\n      border: 1px solid var(--primary-border);\n      padding: 0.55rem 1rem;\n      border-radius: var(--radius-md);\n      font-size: 0.85rem;\n      font-weight: 600;\n      transition: all var(--transition-fast);\n    }\n\n    .compare-bar-pill:hover {\n      background-color: var(--primary-color);\n      color: var(--text-white);\n      border-color: var(--primary-color);\n    }\n\n    .catalog-section {\n      padding: 2.5rem 0 4.5rem 0;\n      background-color: var(--bg-primary);\n    }\n\n    .catalog-layout {\n      display: grid;\n      grid-template-columns: 270px minmax(0, 1fr);\n      gap: 2rem;\n      align-items: start;\n    }\n\n    /* Filter Sidebar */\n    .filter-sidebar {\n      background-color: var(--bg-surface);\n      border: 1px solid var(--border-light);\n      border-radius: var(--radius-lg);\n      padding: 1.35rem;\n      box-shadow: var(--shadow-xs);\n      position: sticky;\n      top: calc(var(--header-height) + 1.25rem);\n    }\n\n    .sidebar-header {\n      display: flex;\n      align-items: center;\n      justify-content: space-between;\n      padding-bottom: 1rem;\n      margin-bottom: 1.15rem;\n      border-bottom: 1px solid var(--border-light);\n    }\n\n    .sidebar-title {\n      font-size: 1.05rem;\n      display: flex;\n      align-items: center;\n      gap: 0.5rem;\n    }\n\n    .sidebar-mobile-close {\n      display: none;\n      width: 34px;\n      height: 34px;\n      border-radius: var(--radius-full);\n      align-items: center;\n      justify-content: center;\n      color: var(--text-muted);\n      border: 1px solid var(--border-light);\n    }\n\n    .filter-group {\n      padding-bottom: 1.25rem;\n      margin-bottom: 1.25rem;\n      border-bottom: 1px solid var(--border-light);\n    }\n\n    .filter-group:last-of-type {\n      border-bottom: none;\n      margin-bottom: 0.75rem;\n      padding-bottom: 0.25rem;\n    }\n\n    .filter-group-title {\n      font-family: var(--font-heading);\n      font-size: 0.85rem;\n      font-weight: 700;\n      text-transform: uppercase;\n      letter-spacing: 0.05em;\n      color: var(--text-primary);\n      margin-bottom: 0.85rem;\n      display: flex;\n      align-items: center;\n      justify-content: space-between;\n    }\n\n    .filter-reset-inline {\n      font-family: var(--font-body);\n      font-size: 0.75rem;\n      font-weight: 600;\n      text-transform: none;\n      letter-spacing: normal;\n      color: var(--primary-color);\n      padding: 0.15rem 0.4rem;\n      border-radius: var(--radius-xs);\n    }\n\n    .filter-reset-inline:hover {\n      background-color: var(--primary-subtle);\n    }\n\n    /* Category List */\n    .category-filter-list {\n      display: flex;\n      flex-direction: column;\n      gap: 0.4rem;\n    }\n\n    .category-filter-btn {\n      width: 100%;\n      display: flex;\n      align-items: center;\n      justify-content: space-between;\n      gap: 0.5rem;\n      padding: 0.6rem 0.8rem;\n      border-radius: var(--radius-md);\n      font-size: 0.875rem;\n      font-weight: 500;\n      color: var(--text-secondary);\n      border: 1px solid transparent;\n      text-align: left;\n      transition: all var(--transition-fast);\n    }\n\n    .category-filter-btn:hover {\n      background-color: var(--bg-secondary);\n      color: var(--text-primary);\n    }\n\n    .category-filter-btn.active {\n      background-color: var(--primary-subtle);\n      color: var(--primary-color);\n      border-color: var(--primary-border);\n      font-weight: 600;\n    }\n\n    .category-count-pill {\n      font-size: 0.725rem;\n      font-weight: 700;\n      padding: 0.15rem 0.5rem;\n      border-radius: var(--radius-full);\n      background-color: var(--bg-tertiary);\n      color: var(--text-muted);\n    }\n\n    .category-filter-btn.active .category-count-pill {\n      background-color: var(--primary-color);\n      color: var(--text-white);\n    }\n\n    /* Dual Price Range Slider */\n    .price-range-readout {\n      display: flex;\n      align-items: center;\n      justify-content: space-between;\n      gap: 0.5rem;\n      background-color: var(--bg-secondary);\n      border: 1px solid var(--border-light);\n      border-radius: var(--radius-md);\n      padding: 0.6rem 0.75rem;\n      margin-bottom: 1rem;\n      font-size: 0.8rem;\n      font-weight: 600;\n      color: var(--text-primary);\n      font-variant-numeric: tabular-nums;\n    }\n\n    .dual-slider-wrap {\n      position: relative;\n      height: 28px;\n      display: flex;\n      align-items: center;\n      margin-bottom: 0.5rem;\n    }\n\n    .slider-track-bg {\n      position: absolute;\n      left: 0;\n      right: 0;\n      height: 6px;\n      border-radius: var(--radius-full);\n      background-color: var(--bg-tertiary);\n      border: 1px solid var(--border-light);\n    }\n\n    .slider-track-fill {\n      position: absolute;\n      height: 6px;\n      border-radius: var(--radius-full);\n      background-color: var(--primary-color);\n      pointer-events: none;\n    }\n\n    .range-input {\n      position: absolute;\n      left: 0;\n      width: 100%;\n      margin: 0;\n      appearance: none;\n      -webkit-appearance: none;\n      background: transparent;\n      pointer-events: none;\n      height: 6px;\n    }\n\n    .range-input::-webkit-slider-thumb {\n      appearance: none;\n      -webkit-appearance: none;\n      pointer-events: auto;\n      width: 18px;\n      height: 18px;\n      border-radius: 50%;\n      background-color: var(--bg-surface);\n      border: 2.5px solid var(--primary-color);\n      box-shadow: var(--shadow-sm);\n      cursor: pointer;\n      transition: transform var(--transition-fast);\n    }\n\n    .range-input::-webkit-slider-thumb:hover {\n      transform: scale(1.12);\n    }\n\n    .range-input::-moz-range-thumb {\n      pointer-events: auto;\n      width: 18px;\n      height: 18px;\n      border-radius: 50%;\n      background-color: var(--bg-surface);\n      border: 2.5px solid var(--primary-color);\n      box-shadow: var(--shadow-sm);\n      cursor: pointer;\n    }\n\n    .price-bounds-labels {\n      display: flex;\n      justify-content: space-between;\n      font-size: 0.725rem;\n      color: var(--text-muted);\n      font-variant-numeric: tabular-nums;\n    }\n\n    /* Brand Checkboxes */\n    .brand-checkbox-list {\n      display: flex;\n      flex-direction: column;\n      gap: 0.55rem;\n    }\n\n    .brand-checkbox-label {\n      display: flex;\n      align-items: center;\n      justify-content: space-between;\n      gap: 0.6rem;\n      font-size: 0.875rem;\n      color: var(--text-secondary);\n      cursor: pointer;\n      padding: 0.25rem 0.2rem;\n      border-radius: var(--radius-xs);\n    }\n\n    .brand-checkbox-label:hover {\n      color: var(--text-primary);\n    }\n\n    .brand-checkbox-left {\n      display: flex;\n      align-items: center;\n      gap: 0.55rem;\n    }\n\n    .brand-checkbox-input {\n      width: 16px;\n      height: 16px;\n      accent-color: var(--primary-color);\n      cursor: pointer;\n      flex-shrink: 0;\n    }\n\n    /* Catalog Toolbar \u0026 Main Column */\n    .catalog-main {\n      min-width: 0;\n    }\n\n    .catalog-toolbar {\n      background-color: var(--bg-secondary);\n      border: 1px solid var(--border-light);\n      border-radius: var(--radius-lg);\n      padding: 1rem 1.25rem;\n      margin-bottom: 1.5rem;\n      display: flex;\n      align-items: center;\n      justify-content: space-between;\n      gap: 1rem;\n      flex-wrap: wrap;\n    }\n\n    .toolbar-left {\n      display: flex;\n      align-items: center;\n      gap: 0.75rem;\n      flex-wrap: wrap;\n    }\n\n    .mobile-filter-toggle-btn {\n      display: none;\n      align-items: center;\n      gap: 0.45rem;\n      padding: 0.55rem 0.95rem;\n      border-radius: var(--radius-md);\n      background-color: var(--bg-surface);\n      border: 1px solid var(--border-medium);\n      color: var(--text-primary);\n      font-size: 0.85rem;\n      font-weight: 600;\n    }\n\n    .mobile-filter-badge {\n      background-color: var(--primary-color);\n      color: var(--text-white);\n      font-size: 0.7rem;\n      font-weight: 700;\n      min-width: 18px;\n      height: 18px;\n      padding: 0 5px;\n      border-radius: var(--radius-full);\n      display: inline-flex;\n      align-items: center;\n      justify-content: center;\n    }\n\n    .results-count-text {\n      font-size: 0.875rem;\n      color: var(--text-secondary);\n      font-weight: 500;\n    }\n\n    .results-count-text strong {\n      color: var(--text-primary);\n    }\n\n    .toolbar-right {\n      display: flex;\n      align-items: center;\n      gap: 0.75rem;\n      flex: 1;\n      justify-content: flex-end;\n      flex-wrap: wrap;\n    }\n\n    .catalog-search-box {\n      position: relative;\n      flex: 1;\n      min-width: 210px;\n      max-width: 300px;\n    }\n\n    .catalog-search-input {\n      width: 100%;\n      padding: 0.55rem 0.9rem 0.55rem 2.25rem;\n      font-size: 0.875rem;\n      border: 1px solid var(--border-light);\n      border-radius: var(--radius-md);\n      background-color: var(--bg-surface);\n      color: var(--text-primary);\n      transition: border-color var(--transition-fast);\n    }\n\n    .catalog-search-input:focus {\n      border-color: var(--primary-color);\n      box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.12);\n    }\n\n    /* Active Filter Chips */\n    .active-filters-bar {\n      display: flex;\n      align-items: center;\n      gap: 0.5rem;\n      flex-wrap: wrap;\n      margin-bottom: 1.25rem;\n    }\n\n    .active-filter-chip {\n      display: inline-flex;\n      align-items: center;\n      gap: 0.4rem;\n      background-color: var(--primary-subtle);\n      color: var(--primary-color);\n      border: 1px solid var(--primary-border);\n      font-size: 0.775rem;\n      font-weight: 600;\n      padding: 0.25rem 0.65rem;\n      border-radius: var(--radius-full);\n    }\n\n    .active-filter-chip button {\n      font-weight: 700;\n      line-height: 1;\n      color: var(--primary-color);\n    }\n\n    /* 4-Column Desktop Grid */\n    .catalog-products-grid {\n      display: grid;\n      grid-template-columns: repeat(4, minmax(0, 1fr));\n      gap: 1.25rem;\n    }\n\n    .catalog-product-card .product-body {\n      padding: 1rem;\n    }\n\n    .catalog-card-top-meta {\n      display: flex;\n      align-items: center;\n      justify-content: space-between;\n      gap: 0.4rem;\n      margin-bottom: 0.35rem;\n    }\n\n    .catalog-category-pill {\n      font-size: 0.68rem;\n      font-weight: 600;\n      padding: 0.15rem 0.5rem;\n      border-radius: var(--radius-full);\n      background-color: var(--bg-tertiary);\n      color: var(--text-secondary);\n      white-space: nowrap;\n    }\n\n    .wishlist-icon-btn {\n      position: absolute;\n      top: 10px;\n      right: 10px;\n      z-index: 3;\n      width: 34px;\n      height: 34px;\n      border-radius: var(--radius-full);\n      background-color: var(--bg-surface);\n      border: 1px solid var(--border-light);\n      color: var(--text-muted);\n      display: inline-flex;\n      align-items: center;\n      justify-content: center;\n      box-shadow: var(--shadow-xs);\n      transition: all var(--transition-fast);\n    }\n\n    .wishlist-icon-btn:hover {\n      color: var(--color-danger);\n      border-color: var(--color-danger-border);\n    }\n\n    .wishlist-icon-btn.is-wishlisted {\n      background-color: var(--color-danger-bg);\n      color: var(--color-danger);\n      border-color: var(--color-danger-border);\n    }\n\n    .catalog-product-title-link {\n      display: block;\n    }\n\n    .catalog-product-title-link:hover .product-title {\n      color: var(--primary-color);\n    }\n\n    .catalog-card-actions {\n      display: flex;\n      flex-direction: column;\n      gap: 0.5rem;\n      margin-top: auto;\n      padding-top: 0.75rem;\n      border-top: 1px solid var(--border-light);\n    }\n\n    .catalog-price-row {\n      display: flex;\n      align-items: baseline;\n      justify-content: space-between;\n      gap: 0.4rem;\n      flex-wrap: wrap;\n    }\n\n    .catalog-price-row .product-price-current {\n      font-size: 1.05rem;\n      font-variant-numeric: tabular-nums;\n    }\n\n    .catalog-btn-row {\n      display: grid;\n      grid-template-columns: 1fr auto;\n      gap: 0.45rem;\n    }\n\n    .btn-compare-mini {\n      padding: 0.45rem 0.6rem;\n      font-size: 0.775rem;\n      border-radius: var(--radius-sm);\n      border: 1px solid var(--border-medium);\n      background-color: var(--bg-surface);\n      color: var(--text-secondary);\n      font-weight: 600;\n      transition: all var(--transition-fast);\n    }\n\n    .btn-compare-mini:hover {\n      border-color: var(--primary-color);\n      color: var(--primary-color);\n    }\n\n    .btn-compare-mini.is-compared {\n      background-color: var(--primary-subtle);\n      border-color: var(--primary-color);\n      color: var(--primary-color);\n    }\n\n    /* Mobile Sidebar Overlay */\n    .filter-backdrop {\n      display: none;\n      position: fixed;\n      inset: 0;\n      background-color: rgba(15, 23, 42, 0.45);\n      z-index: 150;\n    }\n\n    .filter-backdrop.is-open {\n      display: block;\n    }\n\n    /* Responsive Breakpoints */\n    @media (max-width: 1200px) {\n      .catalog-products-grid {\n        grid-template-columns: repeat(2, minmax(0, 1fr));\n      }\n    }\n\n    @media (max-width: 1024px) {\n      .catalog-layout {\n        grid-template-columns: 1fr;\n      }\n\n      .mobile-filter-toggle-btn {\n        display: inline-flex;\n      }\n\n      .filter-sidebar {\n        position: fixed;\n        top: 0;\n        left: 0;\n        bottom: 0;\n        width: 300px;\n        max-width: 88vw;\n        z-index: 160;\n        border-radius: 0;\n        overflow-y: auto;\n        transform: translateX(-105%);\n        transition: transform var(--transition-normal);\n      }\n\n      .filter-sidebar.is-open {\n        transform: translateX(0);\n      }\n\n      .sidebar-mobile-close {\n        display: inline-flex;\n      }\n    }\n\n    @media (max-width: 640px) {\n      .catalog-hero {\n        padding: 2rem 0 1.75rem 0;\n      }\n\n      .catalog-hero-title {\n        font-size: 1.75rem;\n      }\n\n      .catalog-toolbar {\n        padding: 0.9rem;\n      }\n\n      .toolbar-right {\n        width: 100%;\n        justify-content: stretch;\n      }\n\n      .catalog-search-box {\n        max-width: none;\n        width: 100%;\n      }\n\n      .sort-select-wrapper,\n      .sort-select {\n        width: 100%;\n      }\n\n      .catalog-products-grid {\n        grid-template-columns: 1fr;\n      }\n    }\n  \u003c/style\u003e\n\u003c/head\u003e\n\u003cbody\u003e\n\n  \u003c!-- ================= ANNOUNCEMENT BAR ================= --\u003e\n  \u003caside class=\"announcement-bar\" role=\"region\" aria-label=\"Announcement\"\u003e\n    \u003cdiv class=\"container\"\u003e\n      \u003cdiv class=\"announcement-text\"\u003e\n        \u003cspan class=\"announcement-badge\"\u003eCAMPUS HUB\u003c/span\u003e\n        \u003cspan id=\"announcement-dynamic-text\"\u003eFree express shipping on PC builds over PKR 25,000 • 2-Year Official Brand Warranty\u003c/span\u003e\n      \u003c/div\u003e\n      \u003cdiv class=\"announcement-contact\"\u003e\n        \u003cspan\u003eHelpline: \u003ca href=\"tel:+924235789911\" class=\"dynamic-phone-link\"\u003e+92 (0) 42 3578 9911\u003c/a\u003e\u003c/span\u003e\n        \u003cspan\u003e•\u003c/span\u003e\n        \u003ca href=\"contact.html\"\u003eStore Locator\u003c/a\u003e\n      \u003c/div\u003e\n    \u003c/div\u003e\n  \u003c/aside\u003e\n\n  \u003c!-- ================= STICKY NAVBAR ================= --\u003e\n  \u003cheader class=\"site-header\"\u003e\n    \u003cdiv class=\"container\"\u003e\n      \u003cnav class=\"navbar\" aria-label=\"Main Navigation\"\u003e\n\n        \u003ca href=\"../index.html\" class=\"brand-logo-link\" aria-label=\"TechVault Home\"\u003e\n          \u003cimg src=\"../assets/images/logo.png\" alt=\"TechVault Logo\" class=\"brand-logo-image\" onerror=\"this.style.display=\u0027none\u0027; if(this.nextElementSibling) this.nextElementSibling.style.display=\u0027flex\u0027;\"\u003e\n          \u003cdiv class=\"brand-text-fallback\"\u003e\n            \u003cspan class=\"brand-title\"\u003e\u003cspan\u003eTech\u003c/span\u003eVault\u003c/span\u003e\n            \u003cspan class=\"brand-sub\"\u003eGaming Gear \u0026amp; PC Parts\u003c/span\u003e\n          \u003c/div\u003e\n        \u003c/a\u003e\n\n        \u003cul class=\"nav-menu\"\u003e\n          \u003cli class=\"nav-item\"\u003e\n            \u003ca href=\"../index.html\" class=\"nav-link\"\u003eHome\u003c/a\u003e\n          \u003c/li\u003e\n          \u003cli class=\"nav-item has-dropdown\"\u003e\n            \u003ca href=\"gpus.html\" class=\"nav-link active\"\u003e\n              Shop Hardware\n              \u003csvg class=\"dropdown-arrow\" width=\"14\" height=\"14\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"\u003e\u003cpath d=\"m6 9 6 6 6-6\"/\u003e\u003c/svg\u003e\n            \u003c/a\u003e\n            \u003cdiv class=\"dropdown-menu\"\u003e\n              \u003ca href=\"gpus.html\" class=\"dropdown-item\"\u003eGraphics Cards (GPUs)\u003c/a\u003e\n              \u003ca href=\"processors.html\" class=\"dropdown-item\"\u003eProcessors (CPUs)\u003c/a\u003e\n              \u003ca href=\"peripherals.html\" class=\"dropdown-item\"\u003eKeyboards \u0026amp; Mice\u003c/a\u003e\n              \u003ca href=\"monitors.html\" class=\"dropdown-item\"\u003eGaming Monitors\u003c/a\u003e\n              \u003ca href=\"pc-builder.html\" class=\"dropdown-item\" style=\"color: var(--primary-color); font-weight: 600;\"\u003eCustom PC Builder\u003c/a\u003e\n            \u003c/div\u003e\n          \u003c/li\u003e\n          \u003cli class=\"nav-item\"\u003e\n            \u003ca href=\"about.html\" class=\"nav-link\"\u003eAbout Us\u003c/a\u003e\n          \u003c/li\u003e\n          \u003cli class=\"nav-item\"\u003e\n            \u003ca href=\"contact.html\" class=\"nav-link\"\u003eContact \u0026amp; Support\u003c/a\u003e\n          \u003c/li\u003e\n        \u003c/ul\u003e\n\n        \u003cdiv class=\"nav-actions\"\u003e\n          \u003cbutton type=\"button\" class=\"nav-action-btn search-trigger-btn\" aria-label=\"Search\"\u003e\n            \u003csvg width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"\u003e\u003ccircle cx=\"11\" cy=\"11\" r=\"8\"/\u003e\u003cpath d=\"m21 21-4.3-4.3\"/\u003e\u003c/svg\u003e\n          \u003c/button\u003e\n          \u003ca href=\"contact.html\" class=\"nav-action-btn\" aria-label=\"Account\"\u003e\n            \u003csvg width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"\u003e\u003cpath d=\"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2\"/\u003e\u003ccircle cx=\"12\" cy=\"7\" r=\"4\"/\u003e\u003c/svg\u003e\n          \u003c/a\u003e\n          \u003cbutton type=\"button\" class=\"nav-action-btn cart-btn cart-trigger-btn\" aria-label=\"Cart\"\u003e\n            \u003csvg width=\"21\" height=\"21\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"\u003e\u003ccircle cx=\"8\" cy=\"21\" r=\"1\"/\u003e\u003ccircle cx=\"19\" cy=\"21\" r=\"1\"/\u003e\u003cpath d=\"M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12\"/\u003e\u003c/svg\u003e\n            \u003cspan class=\"cart-count-badge\" style=\"display: none;\"\u003e0\u003c/span\u003e\n          \u003c/button\u003e\n          \u003cbutton type=\"button\" class=\"mobile-menu-toggle\" id=\"mobile-menu-toggle\" aria-label=\"Menu\"\u003e\n            \u003csvg width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"\u003e\u003cline x1=\"4\" x2=\"20\" y1=\"12\" y2=\"12\"/\u003e\u003cline x1=\"4\" x2=\"20\" y1=\"6\" y2=\"6\"/\u003e\u003cline x1=\"4\" x2=\"20\" y1=\"18\" y2=\"18\"/\u003e\u003c/svg\u003e\n          \u003c/button\u003e\n        \u003c/div\u003e\n\n      \u003c/nav\u003e\n    \u003c/div\u003e\n  \u003c/header\u003e\n\n  \u003c!-- ================= SLIDE-OVER CART DRAWER ================= --\u003e\n  \u003cdiv class=\"cart-drawer-overlay\" id=\"cart-drawer-overlay\"\u003e\n    \u003cdiv class=\"cart-drawer\"\u003e\n      \u003cdiv class=\"cart-drawer-header\"\u003e\n        \u003ch3 class=\"cart-drawer-title\"\u003eYour Hardware Cart\u003c/h3\u003e\n        \u003cbutton type=\"button\" class=\"cart-drawer-close\" id=\"cart-drawer-close\"\u003e✕\u003c/button\u003e\n      \u003c/div\u003e\n      \u003cdiv class=\"cart-shipping-meter\"\u003e\n        \u003cdiv class=\"shipping-meter-text\" id=\"shipping-meter-status\"\u003eAdd PKR 25,000 for Free Express Delivery!\u003c/div\u003e\n        \u003cdiv class=\"shipping-progress-bg\"\u003e\n          \u003cdiv class=\"shipping-progress-fill\" id=\"shipping-meter-bar\"\u003e\u003c/div\u003e\n        \u003c/div\u003e\n      \u003c/div\u003e\n      \u003cdiv class=\"cart-drawer-body\"\u003e\n        \u003cdiv class=\"cart-empty-state\" id=\"cart-drawer-empty\"\u003e\n          \u003ch4\u003eYour cart is empty\u003c/h4\u003e\n          \u003cp\u003eExplore our catalog to add gaming components.\u003c/p\u003e\n          \u003ca href=\"../index.html#featured-products\" class=\"btn btn-primary btn-sm\"\u003eExplore Gear\u003c/a\u003e\n        \u003c/div\u003e\n        \u003cdiv id=\"cart-drawer-items\"\u003e\u003c/div\u003e\n      \u003c/div\u003e\n      \u003cdiv class=\"cart-drawer-footer\" id=\"cart-drawer-footer\" style=\"display: none;\"\u003e\n        \u003cdiv class=\"cart-subtotal-row\"\u003e\n          \u003cspan\u003eSubtotal\u003c/span\u003e\n          \u003cspan class=\"cart-subtotal-amount\" id=\"cart-drawer-subtotal\"\u003ePKR 0\u003c/span\u003e\n        \u003c/div\u003e\n        \u003cbutton type=\"button\" class=\"btn btn-primary btn-block btn-lg\" id=\"cart-drawer-checkout\"\u003eCheckout\u003c/button\u003e\n        \u003cbutton type=\"button\" class=\"btn btn-outline btn-block btn-sm\" id=\"cart-drawer-clear\" style=\"margin-top: 0.5rem;\"\u003eClear\u003c/button\u003e\n      \u003c/div\u003e\n    \u003c/div\u003e\n  \u003c/div\u003e\n\n  \u003c!-- ================= MOBILE DRAWER ================= --\u003e\n  \u003cdiv class=\"mobile-drawer-overlay\" id=\"mobile-drawer-overlay\"\u003e\n    \u003cdiv class=\"mobile-drawer\"\u003e\n      \u003cdiv class=\"mobile-drawer-header\"\u003e\n        \u003cspan class=\"brand-title\"\u003e\u003cspan\u003eTech\u003c/span\u003eVault\u003c/span\u003e\n        \u003cbutton type=\"button\" class=\"btn-icon\" id=\"mobile-drawer-close\"\u003e✕\u003c/button\u003e\n      \u003c/div\u003e\n      \u003cdiv class=\"mobile-drawer-nav\"\u003e\n        \u003ca href=\"../index.html\" class=\"mobile-nav-link\"\u003eHome\u003c/a\u003e\n        \u003ca href=\"gpus.html\" class=\"mobile-nav-link\"\u003eGraphics Cards\u003c/a\u003e\n        \u003ca href=\"processors.html\" class=\"mobile-nav-link\"\u003eProcessors\u003c/a\u003e\n        \u003ca href=\"peripherals.html\" class=\"mobile-nav-link\"\u003ePeripherals\u003c/a\u003e\n        \u003ca href=\"monitors.html\" class=\"mobile-nav-link\"\u003eMonitors\u003c/a\u003e\n        \u003ca href=\"pc-builder.html\" class=\"mobile-nav-link\" style=\"color: var(--primary-color);\"\u003ePC Builder\u003c/a\u003e\n        \u003ca href=\"about.html\" class=\"mobile-nav-link\"\u003eAbout Us\u003c/a\u003e\n        \u003ca href=\"contact.html\" class=\"mobile-nav-link\"\u003eContact \u0026amp; Support\u003c/a\u003e\n      \u003c/div\u003e\n    \u003c/div\u003e\n  \u003c/div\u003e\n\n  \u003c!-- ================= SEARCH MODAL ================= --\u003e\n  \u003cdiv class=\"search-modal-overlay\" id=\"search-modal-overlay\"\u003e\n    \u003cdiv class=\"search-modal\"\u003e\n      \u003cdiv class=\"search-input-wrapper\"\u003e\n        \u003cinput type=\"text\" id=\"global-search-input\" placeholder=\"Search hardware catalog...\"\u003e\n        \u003cbutton type=\"button\" class=\"btn-icon\" id=\"search-modal-close\"\u003e✕\u003c/button\u003e\n      \u003c/div\u003e\n      \u003cdiv class=\"search-results-container\" id=\"search-modal-results\"\u003e\u003c/div\u003e\n    \u003c/div\u003e\n  \u003c/div\u003e\n\n  \u003c!-- ================= MAIN CONTENT ================= --\u003e\n  \u003cmain id=\"page-content\"\u003e\n    \u003csection class=\"catalog-hero\"\u003e\n      \u003cdiv class=\"container\"\u003e\n        \u003cnav class=\"catalog-breadcrumb\" aria-label=\"Breadcrumb\"\u003e\n          \u003ca href=\"../index.html\"\u003eHome\u003c/a\u003e\n          \u003cspan\u003e/\u003c/span\u003e\n          \u003cspan aria-current=\"page\"\u003ePC Components Catalog\u003c/span\u003e\n        \u003c/nav\u003e\n\n        \u003cdiv class=\"catalog-hero-top\"\u003e\n          \u003cdiv\u003e\n            \u003cspan class=\"section-tag\"\u003eVerified Hardware Inventory\u003c/span\u003e\n            \u003ch1 class=\"catalog-hero-title\"\u003ePC Components Catalog\u003c/h1\u003e\n            \u003cp class=\"catalog-hero-sub\"\u003e\n              Explore official distributor-backed GPUs, processors, motherboards, RAM, storage, liquid coolers, and ATX 3.0 power supplies in PKR.\n            \u003c/p\u003e\n          \u003c/div\u003e\n          \u003cdiv class=\"catalog-quick-links\"\u003e\n            \u003ca href=\"compare.html\" class=\"compare-bar-pill\" id=\"header-compare-link\"\u003e\n              \u003csvg width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"\u003e\u003cpath d=\"M16 3h5v5\"/\u003e\u003cpath d=\"M8 3H3v5\"/\u003e\u003cpath d=\"M12 22v-8.3a4 4 0 0 0-1.172-2.872L3 3\"/\u003e\u003cpath d=\"m15 9 6-6\"/\u003e\u003c/svg\u003e\n              Compare Hardware (\u003cspan id=\"header-compare-count\"\u003e0\u003c/span\u003e/3)\n            \u003c/a\u003e\n          \u003c/div\u003e\n        \u003c/div\u003e\n      \u003c/div\u003e\n    \u003c/section\u003e\n\n    \u003csection class=\"catalog-section\"\u003e\n      \u003cdiv class=\"container\"\u003e\n        \u003cdiv class=\"filter-backdrop\" id=\"filter-backdrop\"\u003e\u003c/div\u003e\n\n        \u003cdiv class=\"catalog-layout\"\u003e\n          \u003c!-- Collapsible Filter Sidebar --\u003e\n          \u003caside class=\"filter-sidebar\" id=\"filter-sidebar\" aria-label=\"Component Filters\"\u003e\n            \u003cdiv class=\"sidebar-header\"\u003e\n              \u003ch2 class=\"sidebar-title\"\u003e\n                \u003csvg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"\u003e\u003cpolygon points=\"22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3\"/\u003e\u003c/svg\u003e\n                Filter Components\n              \u003c/h2\u003e\n              \u003cbutton type=\"button\" class=\"sidebar-mobile-close\" id=\"sidebar-mobile-close\" aria-label=\"Close filters\"\u003e✕\u003c/button\u003e\n            \u003c/div\u003e\n\n            \u003c!-- Categories --\u003e\n            \u003cdiv class=\"filter-group\"\u003e\n              \u003cdiv class=\"filter-group-title\"\u003e\n                \u003cspan\u003eCategories\u003c/span\u003e\n              \u003c/div\u003e\n              \u003cdiv class=\"category-filter-list\" id=\"category-filter-list\"\u003e\u003c/div\u003e\n            \u003c/div\u003e\n\n            \u003c!-- Price Range Slider --\u003e\n            \u003cdiv class=\"filter-group\"\u003e\n              \u003cdiv class=\"filter-group-title\"\u003e\n                \u003cspan\u003ePrice Range (PKR)\u003c/span\u003e\n                \u003cbutton type=\"button\" class=\"filter-reset-inline\" id=\"reset-price-btn\"\u003eReset\u003c/button\u003e\n              \u003c/div\u003e\n              \u003cdiv class=\"price-range-readout\" id=\"price-range-display\"\u003e\n                \u003cspan id=\"price-min-readout\"\u003ePKR 0\u003c/span\u003e\n                \u003cspan\u003e—\u003c/span\u003e\n                \u003cspan id=\"price-max-readout\"\u003ePKR 0\u003c/span\u003e\n              \u003c/div\u003e\n              \u003cdiv class=\"dual-slider-wrap\"\u003e\n                \u003cdiv class=\"slider-track-bg\"\u003e\u003c/div\u003e\n                \u003cdiv class=\"slider-track-fill\" id=\"slider-track-fill\"\u003e\u003c/div\u003e\n                \u003cinput type=\"range\" id=\"price-min-slider\" class=\"range-input\" aria-label=\"Minimum price in PKR\"\u003e\n                \u003cinput type=\"range\" id=\"price-max-slider\" class=\"range-input\" aria-label=\"Maximum price in PKR\"\u003e\n              \u003c/div\u003e\n              \u003cdiv class=\"price-bounds-labels\"\u003e\n                \u003cspan id=\"price-bound-min\"\u003eMin\u003c/span\u003e\n                \u003cspan id=\"price-bound-max\"\u003eMax\u003c/span\u003e\n              \u003c/div\u003e\n            \u003c/div\u003e\n\n            \u003c!-- Brand Checkboxes --\u003e\n            \u003cdiv class=\"filter-group\"\u003e\n              \u003cdiv class=\"filter-group-title\"\u003e\n                \u003cspan\u003eBrands\u003c/span\u003e\n              \u003c/div\u003e\n              \u003cdiv class=\"brand-checkbox-list\" id=\"brand-checkbox-list\"\u003e\u003c/div\u003e\n            \u003c/div\u003e\n\n            \u003cbutton type=\"button\" class=\"btn btn-outline btn-sm btn-block\" id=\"clear-all-sidebar-btn\"\u003e\n              Clear All Filters\n            \u003c/button\u003e\n          \u003c/aside\u003e\n\n          \u003c!-- Main Catalog Column --\u003e\n          \u003cdiv class=\"catalog-main\"\u003e\n            \u003cdiv class=\"catalog-toolbar\"\u003e\n              \u003cdiv class=\"toolbar-left\"\u003e\n                \u003cbutton type=\"button\" class=\"mobile-filter-toggle-btn\" id=\"mobile-filter-toggle-btn\" aria-expanded=\"false\" aria-controls=\"filter-sidebar\"\u003e\n                  \u003csvg width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"\u003e\u003cpolygon points=\"22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3\"/\u003e\u003c/svg\u003e\n                  Filters\n                  \u003cspan class=\"mobile-filter-badge\" id=\"mobile-filter-badge\" style=\"display: none;\"\u003e0\u003c/span\u003e\n                \u003c/button\u003e\n                \u003cdiv class=\"results-count-text\" id=\"results-count-text\"\u003eLoading components...\u003c/div\u003e\n              \u003c/div\u003e\n\n              \u003cdiv class=\"toolbar-right\"\u003e\n                \u003cdiv class=\"catalog-search-box\"\u003e\n                  \u003csvg class=\"filter-search-icon\" width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"\u003e\u003ccircle cx=\"11\" cy=\"11\" r=\"8\"/\u003e\u003cpath d=\"m21 21-4.3-4.3\"/\u003e\u003c/svg\u003e\n                  \u003cinput type=\"search\" id=\"catalog-search-input\" class=\"catalog-search-input\" placeholder=\"Search name or brand...\" aria-label=\"Search components by name or brand\"\u003e\n                \u003c/div\u003e\n\n                \u003cdiv class=\"sort-select-wrapper\"\u003e\n                  \u003cselect id=\"catalog-sort-select\" class=\"sort-select\" aria-label=\"Sort components\"\u003e\n                    \u003coption value=\"default\"\u003eDefault Sorting\u003c/option\u003e\n                    \u003coption value=\"price-asc\"\u003ePrice: Low to High\u003c/option\u003e\n                    \u003coption value=\"price-desc\"\u003ePrice: High to Low\u003c/option\u003e\n                    \u003coption value=\"rating-desc\"\u003eRating: Highest First\u003c/option\u003e\n                    \u003coption value=\"rating-asc\"\u003eRating: Lowest First\u003c/option\u003e\n                  \u003c/select\u003e\n                \u003c/div\u003e\n\n                \u003cbutton type=\"button\" class=\"btn btn-secondary btn-sm\" id=\"clear-all-toolbar-btn\"\u003e\n                  Clear All\n                \u003c/button\u003e\n              \u003c/div\u003e\n            \u003c/div\u003e\n\n            \u003cdiv class=\"active-filters-bar\" id=\"active-filters-bar\" style=\"display: none;\"\u003e\u003c/div\u003e\n\n            \u003cdiv class=\"catalog-products-grid\" id=\"catalog-products-grid\"\u003e\u003c/div\u003e\n          \u003c/div\u003e\n        \u003c/div\u003e\n      \u003c/div\u003e\n    \u003c/section\u003e\n  \u003c/main\u003e\n\n  \u003c!-- ================= SHARED FOOTER ================= --\u003e\n  \u003cfooter class=\"site-footer\"\u003e\n    \u003cdiv class=\"container\"\u003e\n      \u003cdiv class=\"footer-top\"\u003e\n        \u003cdiv class=\"footer-brand\"\u003e\n          \u003ca href=\"../index.html\" class=\"footer-brand-logo\" aria-label=\"TechVault Home\"\u003e\n            \u003cimg src=\"../assets/images/logo-light.png\" alt=\"TechVault Logo\" class=\"footer-logo-image\" onerror=\"this.src=\u0027../assets/images/logo.png\u0027; this.style.filter=\u0027brightness(0) invert(1)\u0027;\"\u003e\n            \u003cspan class=\"brand-title footer-brand-fallback\" style=\"color: #FFFFFF;\"\u003e\u003cspan\u003eTech\u003c/span\u003eVault\u003c/span\u003e\n          \u003c/a\u003e\n          \u003cp\u003eVerified gaming hardware, custom rigs, and tournament peripherals with nationwide official warranty.\u003c/p\u003e\n        \u003c/div\u003e\n        \u003cdiv\u003e\n          \u003ch4 class=\"footer-col-title\"\u003eShop Hardware\u003c/h4\u003e\n          \u003cul class=\"footer-links\"\u003e\n            \u003cli\u003e\u003ca href=\"gpus.html\" class=\"footer-link\"\u003eGraphics Cards (GPUs)\u003c/a\u003e\u003c/li\u003e\n            \u003cli\u003e\u003ca href=\"processors.html\" class=\"footer-link\"\u003eProcessors (CPUs)\u003c/a\u003e\u003c/li\u003e\n            \u003cli\u003e\u003ca href=\"peripherals.html\" class=\"footer-link\"\u003eKeyboards \u0026amp; Mice\u003c/a\u003e\u003c/li\u003e\n            \u003cli\u003e\u003ca href=\"pc-builder.html\" class=\"footer-link\"\u003eCustom PC Builder\u003c/a\u003e\u003c/li\u003e\n          \u003c/ul\u003e\n        \u003c/div\u003e\n        \u003cdiv\u003e\n          \u003ch4 class=\"footer-col-title\"\u003eCustomer Support\u003c/h4\u003e\n          \u003cul class=\"footer-links\"\u003e\n            \u003cli\u003e\u003ca href=\"contact.html\" class=\"footer-link\"\u003eWarranty Lookup Tool\u003c/a\u003e\u003c/li\u003e\n            \u003cli\u003e\u003ca href=\"contact.html\" class=\"footer-link\"\u003eSupport \u0026amp; RMA Desk\u003c/a\u003e\u003c/li\u003e\n            \u003cli\u003e\u003ca href=\"contact.html#faqs\" class=\"footer-link\"\u003eHardware FAQs\u003c/a\u003e\u003c/li\u003e\n          \u003c/ul\u003e\n        \u003c/div\u003e\n        \u003cdiv\u003e\n          \u003ch4 class=\"footer-col-title\"\u003eAcademic Showcase\u003c/h4\u003e\n          \u003cp style=\"font-size: 0.85rem; color: #94A3B8;\"\u003eBuilt by TechVault Team for University Web Development Coursework.\u003c/p\u003e\n        \u003c/div\u003e\n      \u003c/div\u003e\n      \u003cdiv class=\"footer-bottom\"\u003e\n        \u003cdiv class=\"container\" style=\"padding: 0;\"\u003e\n          \u003cdiv class=\"footer-credit\"\u003e© 2026 TechVault Pakistan. Academic Showcase.\u003c/div\u003e\n          \u003cdiv class=\"footer-disclosure\"\u003e* Product visuals curated for university coursework purposes.\u003c/div\u003e\n        \u003c/div\u003e\n      \u003c/div\u003e\n    \u003c/div\u003e\n  \u003c/footer\u003e\n\n  \u003cdiv class=\"toast-container\" id=\"toast-container\"\u003e\u003c/div\u003e\n  \u003cscript src=\"../js/data.js\"\u003e\u003c/script\u003e\n  \u003cscript src=\"../js/main.js\"\u003e\u003c/script\u003e\n\n  \u003cscript\u003e\n    (function () {\n      \u0027use strict\u0027;\n\n      const WISHLIST_KEY = \u0027techvault_wishlist_v1\u0027;\n      const COMPARE_KEY = \u0027techvault_compare_ids_v1\u0027;\n      const SELECTED_PRODUCT_KEY = \u0027techvault_selected_product_id\u0027;\n\n      const FALLBACK_IMG = \"data:image/svg+xml,%3Csvg xmlns=\u0027http://www.w3.org/2000/svg\u0027 width=\u0027400\u0027 height=\u0027400\u0027 viewBox=\u00270 0 400 400\u0027%3E%3Crect width=\u0027400\u0027 height=\u0027400\u0027 fill=\u0027%23F1F5F9\u0027/%3E%3Ctext x=\u002750%25\u0027 y=\u002750%25\u0027 dominant-baseline=\u0027middle\u0027 text-anchor=\u0027middle\u0027 fill=\u0027%2364748B\u0027 font-family=\u0027sans-serif\u0027 font-size=\u002716\u0027%3EImage Unavailable%3C/text%3E%3C/svg%3E\";\n\n      const allCatalog = Array.isArray(window.PRODUCTS) ? window.PRODUCTS : (typeof PRODUCTS !== \u0027undefined\u0027 ? PRODUCTS : []);\n      const componentProducts = allCatalog.filter(function (p) {\n        return p \u0026\u0026 p.category === \u0027components\u0027;\n      });\n\n      const CATEGORY_DEFS = [\n        { id: \u0027all\u0027, label: \u0027All Components\u0027, match: function () { return true; } },\n        { id: \u0027gpus\u0027, label: \u0027Graphics Cards (GPUs)\u0027, match: function (p) { return p.categoryLabel === \u0027Graphics Cards\u0027; } },\n        { id: \u0027cpus\u0027, label: \u0027Processors (CPUs)\u0027, match: function (p) { return p.categoryLabel === \u0027Processors\u0027; } },\n        { id: \u0027motherboards\u0027, label: \u0027Motherboards\u0027, match: function (p) { return p.categoryLabel === \u0027Motherboards\u0027; } },\n        { id: \u0027ram\u0027, label: \u0027RAM\u0027, match: function (p) { return p.categoryLabel === \u0027RAM\u0027; } },\n        { id: \u0027other\u0027, label: \u0027Storage, Cooling \u0026 PSU\u0027, match: function (p) { return [\u0027Storage\u0027, \u0027Cooling\u0027, \u0027Power Supplies\u0027].indexOf(p.categoryLabel) !== -1; } }\n      ];\n\n      const prices = componentProducts.map(function (p) { return Number(p.price) || 0; });\n      const rawMin = prices.length ? Math.min.apply(null, prices) : 0;\n      const rawMax = prices.length ? Math.max.apply(null, prices) : 500000;\n      const minBound = Math.floor(rawMin / 1000) * 1000;\n      const maxBound = Math.ceil(rawMax / 1000) * 1000;\n\n      const availableBrands = Array.from(new Set(componentProducts.map(function (p) { return p.brand; }).filter(Boolean))).sort();\n\n      const state = {\n        category: \u0027all\u0027,\n        search: \u0027\u0027,\n        brands: [],\n        minPrice: minBound,\n        maxPrice: maxBound,\n        sort: \u0027default\u0027\n      };\n\n      const esc = typeof window.escapeHtml === \u0027function\u0027 ? window.escapeHtml : function (s) {\n        return String(s || \u0027\u0027).replace(/\u0026/g, \u0027\u0026amp;\u0027).replace(/\u003c/g, \u0027\u0026lt;\u0027).replace(/\u003e/g, \u0027\u0026gt;\u0027).replace(/\"/g, \u0027\u0026quot;\u0027).replace(/\u0027/g, \u0027\u0026#039;\u0027);\n      };\n\n      function fmtPKR(val) {\n        return \u0027PKR \u0027 + Number(val || 0).toLocaleString(\u0027en-US\u0027);\n      }\n\n      function readStoredIds(key) {\n        try {\n          const parsed = JSON.parse(localStorage.getItem(key) || \u0027[]\u0027);\n          return Array.isArray(parsed) ? parsed.map(Number).filter(function (n) { return !isNaN(n); }) : [];\n        } catch (e) {\n          return [];\n        }\n      }\n\n      function writeStoredIds(key, ids) {\n        try {\n          localStorage.setItem(key, JSON.stringify(ids));\n        } catch (e) {\n          /* ignore storage errors */\n        }\n      }\n\n      function handleWishlist(productId) {\n        if (typeof window.toggleWishlist === \u0027function\u0027) {\n          window.toggleWishlist(productId);\n          return;\n        }\n        const id = Number(productId);\n        const list = readStoredIds(WISHLIST_KEY);\n        const idx = list.indexOf(id);\n        const prod = componentProducts.find(function (p) { return p.id === id; });\n        const label = prod ? prod.name : \u0027Component\u0027;\n        if (idx \u003e -1) {\n          list.splice(idx, 1);\n          writeStoredIds(WISHLIST_KEY, list);\n          if (typeof window.showToast === \u0027function\u0027) {\n            window.showToast(\u0027Removed \"\u0027 + label + \u0027\" from wishlist.\u0027, \u0027info\u0027);\n          }\n        } else {\n          list.push(id);\n          writeStoredIds(WISHLIST_KEY, list);\n          if (typeof window.showToast === \u0027function\u0027) {\n            window.showToast(\u0027Saved \"\u0027 + label + \u0027\" to your wishlist.\u0027, \u0027success\u0027);\n          }\n        }\n      }\n\n      function toggleCompare(productId) {\n        const id = Number(productId);\n        const ids = readStoredIds(COMPARE_KEY);\n        const idx = ids.indexOf(id);\n        const prod = componentProducts.find(function (p) { return p.id === id; });\n        const label = prod ? prod.name : \u0027Component\u0027;\n\n        if (idx \u003e -1) {\n          ids.splice(idx, 1);\n          writeStoredIds(COMPARE_KEY, ids);\n          if (typeof window.showToast === \u0027function\u0027) {\n            window.showToast(\u0027Removed \"\u0027 + label + \u0027\" from compare list.\u0027, \u0027info\u0027);\n          }\n        } else {\n          if (ids.length \u003e= 3) {\n            if (typeof window.showToast === \u0027function\u0027) {\n              window.showToast(\u0027Compare list is full (max 3 items). Remove one on Compare page.\u0027, \u0027warning\u0027);\n            }\n            return;\n          }\n          ids.push(id);\n          writeStoredIds(COMPARE_KEY, ids);\n          if (typeof window.showToast === \u0027function\u0027) {\n            window.showToast(\u0027Added \"\u0027 + label + \u0027\" to hardware comparison.\u0027, \u0027success\u0027);\n          }\n        }\n        updateCompareCounter();\n        renderProducts();\n      }\n\n      function updateCompareCounter() {\n        const countEl = document.getElementById(\u0027header-compare-count\u0027);\n        if (countEl) {\n          countEl.textContent = String(readStoredIds(COMPARE_KEY).length);\n        }\n      }\n\n      function renderStars(rating) {\n        const full = Math.round(Number(rating) || 0);\n        let out = \u0027\u0027;\n        for (let i = 1; i \u003c= 5; i++) {\n          out += i \u003c= full ? \u0027★\u0027 : \u0027☆\u0027;\n        }\n        return out;\n      }\n\n      function initFromUrl() {\n        const params = new URLSearchParams(window.location.search);\n        const catParam = (params.get(\u0027category\u0027) || \u0027\u0027).trim().toLowerCase();\n        if (!catParam) return;\n        const matched = CATEGORY_DEFS.find(function (c) {\n          return c.id === catParam || c.label.toLowerCase().indexOf(catParam) !== -1;\n        });\n        if (matched) {\n          state.category = matched.id;\n        }\n      }\n\n      function renderCategories() {\n        const container = document.getElementById(\u0027category-filter-list\u0027);\n        if (!container) return;\n\n        container.innerHTML = CATEGORY_DEFS.map(function (cat) {\n          const count = componentProducts.filter(cat.match).length;\n          const activeClass = state.category === cat.id ? \u0027active\u0027 : \u0027\u0027;\n          return \u0027\u003cbutton type=\"button\" class=\"category-filter-btn \u0027 + activeClass + \u0027\" data-cat=\"\u0027 + esc(cat.id) + \u0027\"\u003e\u0027 +\n            \u0027\u003cspan\u003e\u0027 + esc(cat.label) + \u0027\u003c/span\u003e\u0027 +\n            \u0027\u003cspan class=\"category-count-pill\"\u003e\u0027 + count + \u0027\u003c/span\u003e\u0027 +\n          \u0027\u003c/button\u003e\u0027;\n        }).join(\u0027\u0027);\n\n        container.querySelectorAll(\u0027.category-filter-btn\u0027).forEach(function (btn) {\n          btn.addEventListener(\u0027click\u0027, function () {\n            state.category = btn.getAttribute(\u0027data-cat\u0027);\n            renderCategories();\n            renderProducts();\n          });\n        });\n      }\n\n      function renderBrandCheckboxes() {\n        const container = document.getElementById(\u0027brand-checkbox-list\u0027);\n        if (!container) return;\n\n        if (!availableBrands.length) {\n          container.innerHTML = \u0027\u003cp class=\"text-muted\" style=\"font-size:0.825rem;\"\u003eNo component brands available.\u003c/p\u003e\u0027;\n          return;\n        }\n\n        container.innerHTML = availableBrands.map(function (brand, idx) {\n          const count = componentProducts.filter(function (p) { return p.brand === brand; }).length;\n          const checked = state.brands.indexOf(brand) !== -1 ? \u0027checked\u0027 : \u0027\u0027;\n          return \u0027\u003clabel class=\"brand-checkbox-label\" for=\"brand-chk-\u0027 + idx + \u0027\"\u003e\u0027 +\n            \u0027\u003cspan class=\"brand-checkbox-left\"\u003e\u0027 +\n              \u0027\u003cinput type=\"checkbox\" class=\"brand-checkbox-input\" id=\"brand-chk-\u0027 + idx + \u0027\" value=\"\u0027 + esc(brand) + \u0027\" \u0027 + checked + \u0027\u003e\u0027 +\n              \u0027\u003cspan\u003e\u0027 + esc(brand) + \u0027\u003c/span\u003e\u0027 +\n            \u0027\u003c/span\u003e\u0027 +\n            \u0027\u003cspan class=\"category-count-pill\"\u003e\u0027 + count + \u0027\u003c/span\u003e\u0027 +\n          \u0027\u003c/label\u003e\u0027;\n        }).join(\u0027\u0027);\n\n        container.querySelectorAll(\u0027.brand-checkbox-input\u0027).forEach(function (chk) {\n          chk.addEventListener(\u0027change\u0027, function () {\n            const val = chk.value;\n            if (chk.checked) {\n              if (state.brands.indexOf(val) === -1) state.brands.push(val);\n            } else {\n              state.brands = state.brands.filter(function (b) { return b !== val; });\n            }\n            renderProducts();\n          });\n        });\n      }\n\n      function setupPriceSliders() {\n        const minSlider = document.getElementById(\u0027price-min-slider\u0027);\n        const maxSlider = document.getElementById(\u0027price-max-slider\u0027);\n        const boundMinEl = document.getElementById(\u0027price-bound-min\u0027);\n        const boundMaxEl = document.getElementById(\u0027price-bound-max\u0027);\n\n        if (!minSlider || !maxSlider) return;\n\n        [minSlider, maxSlider].forEach(function (slider) {\n          slider.min = String(minBound);\n          slider.max = String(maxBound);\n          slider.step = \u0027500\u0027;\n        });\n\n        minSlider.value = String(state.minPrice);\n        maxSlider.value = String(state.maxPrice);\n        if (boundMinEl) boundMinEl.textContent = fmtPKR(minBound);\n        if (boundMaxEl) boundMaxEl.textContent = fmtPKR(maxBound);\n\n        function syncPriceUI() {\n          const minReadout = document.getElementById(\u0027price-min-readout\u0027);\n          const maxReadout = document.getElementById(\u0027price-max-readout\u0027);\n          const trackFill = document.getElementById(\u0027slider-track-fill\u0027);\n\n          if (minReadout) minReadout.textContent = fmtPKR(state.minPrice);\n          if (maxReadout) maxReadout.textContent = fmtPKR(state.maxPrice);\n\n          if (trackFill) {\n            const span = Math.max(1, maxBound - minBound);\n            const leftPct = ((state.minPrice - minBound) / span) * 100;\n            const rightPct = ((state.maxPrice - minBound) / span) * 100;\n            trackFill.style.left = leftPct + \u0027%\u0027;\n            trackFill.style.width = Math.max(0, rightPct - leftPct) + \u0027%\u0027;\n          }\n        }\n\n        minSlider.addEventListener(\u0027input\u0027, function () {\n          let val = Number(minSlider.value);\n          if (val \u003e state.maxPrice) {\n            val = state.maxPrice;\n            minSlider.value = String(val);\n          }\n          state.minPrice = val;\n          syncPriceUI();\n          renderProducts();\n        });\n\n        maxSlider.addEventListener(\u0027input\u0027, function () {\n          let val = Number(maxSlider.value);\n          if (val \u003c state.minPrice) {\n            val = state.minPrice;\n            maxSlider.value = String(val);\n          }\n          state.maxPrice = val;\n          syncPriceUI();\n          renderProducts();\n        });\n\n        const resetPriceBtn = document.getElementById(\u0027reset-price-btn\u0027);\n        if (resetPriceBtn) {\n          resetPriceBtn.addEventListener(\u0027click\u0027, function () {\n            state.minPrice = minBound;\n            state.maxPrice = maxBound;\n            minSlider.value = String(minBound);\n            maxSlider.value = String(maxBound);\n            syncPriceUI();\n            renderProducts();\n          });\n        }\n\n        syncPriceUI();\n      }\n\n      function getFilteredProducts() {\n        const activeCat = CATEGORY_DEFS.find(function (c) { return c.id === state.category; }) || CATEGORY_DEFS[0];\n\n        let list = componentProducts.filter(function (p) {\n          if (!activeCat.match(p)) return false;\n\n          if (state.brands.length \u0026\u0026 state.brands.indexOf(p.brand) === -1) return false;\n\n          const price = Number(p.price) || 0;\n          if (price \u003c state.minPrice || price \u003e state.maxPrice) return false;\n\n          if (state.search) {\n            const q = state.search.toLowerCase();\n            const inName = (p.name || \u0027\u0027).toLowerCase().indexOf(q) !== -1;\n            const inBrand = (p.brand || \u0027\u0027).toLowerCase().indexOf(q) !== -1;\n            const inCat = (p.categoryLabel || \u0027\u0027).toLowerCase().indexOf(q) !== -1;\n            const inSpecs = Array.isArray(p.specs) \u0026\u0026 p.specs.some(function (s) { return s.toLowerCase().indexOf(q) !== -1; });\n            if (!inName \u0026\u0026 !inBrand \u0026\u0026 !inCat \u0026\u0026 !inSpecs) return false;\n          }\n\n          return true;\n        });\n\n        if (state.sort === \u0027price-asc\u0027) {\n          list.sort(function (a, b) { return a.price - b.price; });\n        } else if (state.sort === \u0027price-desc\u0027) {\n          list.sort(function (a, b) { return b.price - a.price; });\n        } else if (state.sort === \u0027rating-desc\u0027) {\n          list.sort(function (a, b) { return b.rating - a.rating || b.reviewsCount - a.reviewsCount; });\n        } else if (state.sort === \u0027rating-asc\u0027) {\n          list.sort(function (a, b) { return a.rating - b.rating || a.reviewsCount - b.reviewsCount; });\n        }\n\n        return list;\n      }\n\n      function updateActiveFiltersUI() {\n        const bar = document.getElementById(\u0027active-filters-bar\u0027);\n        const badge = document.getElementById(\u0027mobile-filter-badge\u0027);\n        const chips = [];\n\n        if (state.category !== \u0027all\u0027) {\n          const catDef = CATEGORY_DEFS.find(function (c) { return c.id === state.category; });\n          chips.push({ type: \u0027category\u0027, label: \u0027Category: \u0027 + (catDef ? catDef.label : state.category) });\n        }\n        if (state.minPrice \u003e minBound || state.maxPrice \u003c maxBound) {\n          chips.push({ type: \u0027price\u0027, label: fmtPKR(state.minPrice) + \u0027 – \u0027 + fmtPKR(state.maxPrice) });\n        }\n        state.brands.forEach(function (brand) {\n          chips.push({ type: \u0027brand\u0027, value: brand, label: \u0027Brand: \u0027 + brand });\n        });\n        if (state.search) {\n          chips.push({ type: \u0027search\u0027, label: \u0027Search: \"\u0027 + state.search + \u0027\"\u0027 });\n        }\n\n        if (badge) {\n          badge.textContent = String(chips.length);\n          badge.style.display = chips.length \u003e 0 ? \u0027inline-flex\u0027 : \u0027none\u0027;\n        }\n\n        if (!bar) return;\n        if (!chips.length) {\n          bar.style.display = \u0027none\u0027;\n          bar.innerHTML = \u0027\u0027;\n          return;\n        }\n\n        bar.style.display = \u0027flex\u0027;\n        bar.innerHTML = chips.map(function (chip) {\n          return \u0027\u003cspan class=\"active-filter-chip\"\u003e\u0027 +\n            esc(chip.label) +\n            \u0027\u003cbutton type=\"button\" data-clear-type=\"\u0027 + esc(chip.type) + \u0027\" data-clear-val=\"\u0027 + esc(chip.value || \u0027\u0027) + \u0027\" aria-label=\"Remove filter\"\u003e✕\u003c/button\u003e\u0027 +\n          \u0027\u003c/span\u003e\u0027;\n        }).join(\u0027\u0027);\n\n        bar.querySelectorAll(\u0027button[data-clear-type]\u0027).forEach(function (btn) {\n          btn.addEventListener(\u0027click\u0027, function () {\n            const type = btn.getAttribute(\u0027data-clear-type\u0027);\n            const val = btn.getAttribute(\u0027data-clear-val\u0027);\n            if (type === \u0027category\u0027) {\n              state.category = \u0027all\u0027;\n              renderCategories();\n            } else if (type === \u0027price\u0027) {\n              document.getElementById(\u0027reset-price-btn\u0027).click();\n              return;\n            } else if (type === \u0027brand\u0027) {\n              state.brands = state.brands.filter(function (b) { return b !== val; });\n              renderBrandCheckboxes();\n            } else if (type === \u0027search\u0027) {\n              state.search = \u0027\u0027;\n              const si = document.getElementById(\u0027catalog-search-input\u0027);\n              if (si) si.value = \u0027\u0027;\n            }\n            renderProducts();\n          });\n        });\n      }\n\n      function clearAllFilters() {\n        state.category = \u0027all\u0027;\n        state.search = \u0027\u0027;\n        state.brands = [];\n        state.minPrice = minBound;\n        state.maxPrice = maxBound;\n        state.sort = \u0027default\u0027;\n\n        const searchInput = document.getElementById(\u0027catalog-search-input\u0027);\n        const sortSelect = document.getElementById(\u0027catalog-sort-select\u0027);\n        const minSlider = document.getElementById(\u0027price-min-slider\u0027);\n        const maxSlider = document.getElementById(\u0027price-max-slider\u0027);\n\n        if (searchInput) searchInput.value = \u0027\u0027;\n        if (sortSelect) sortSelect.value = \u0027default\u0027;\n        if (minSlider) minSlider.value = String(minBound);\n        if (maxSlider) maxSlider.value = String(maxBound);\n\n        setupPriceSliders();\n        renderCategories();\n        renderBrandCheckboxes();\n        renderProducts();\n      }\n\n      function renderProducts() {\n        const grid = document.getElementById(\u0027catalog-products-grid\u0027);\n        const countEl = document.getElementById(\u0027results-count-text\u0027);\n        if (!grid) return;\n\n        updateActiveFiltersUI();\n        const filtered = getFilteredProducts();\n        const wishlistIds = readStoredIds(WISHLIST_KEY);\n        const compareIds = readStoredIds(COMPARE_KEY);\n\n        if (countEl) {\n          countEl.innerHTML = \u0027Showing \u003cstrong\u003e\u0027 + filtered.length + \u0027\u003c/strong\u003e of \u003cstrong\u003e\u0027 + componentProducts.length + \u0027\u003c/strong\u003e PC components\u0027;\n        }\n\n        if (!filtered.length) {\n          const catDef = CATEGORY_DEFS.find(function (c) { return c.id === state.category; });\n          const categoryCount = catDef ? componentProducts.filter(catDef.match).length : 0;\n          const isEmptyCategory = state.category !== \u0027all\u0027 \u0026\u0026 categoryCount === 0;\n\n          const titleText = isEmptyCategory\n            ? \u0027No \u0027 + catDef.label + \u0027 Currently Listed\u0027\n            : \u0027No Components Match Your Filters\u0027;\n          const descText = isEmptyCategory\n            ? \u0027Our active catalog does not currently include \u0027 + catDef.label + \u0027 entries. View all available components or reset filters to explore GPUs, CPUs, storage, cooling, and power supplies.\u0027\n            : \u0027Try widening your PKR price range, clearing brand selections, or adjusting your search keywords.\u0027;\n\n          grid.innerHTML = \u0027\u003cdiv class=\"products-empty-state\"\u003e\u0027 +\n            \u0027\u003cdiv class=\"empty-state-icon\"\u003e\u0027 +\n              \u0027\u003csvg width=\"28\" height=\"28\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"\u003e\u003ccircle cx=\"11\" cy=\"11\" r=\"8\"/\u003e\u003cpath d=\"m21 21-4.3-4.3\"/\u003e\u003c/svg\u003e\u0027 +\n            \u0027\u003c/div\u003e\u0027 +\n            \u0027\u003ch3\u003e\u0027 + esc(titleText) + \u0027\u003c/h3\u003e\u0027 +\n            \u0027\u003cp\u003e\u0027 + esc(descText) + \u0027\u003c/p\u003e\u0027 +\n            \u0027\u003cbutton type=\"button\" class=\"btn btn-primary btn-sm\" id=\"empty-clear-filters-btn\"\u003eShow All Components\u003c/button\u003e\u0027 +\n          \u0027\u003c/div\u003e\u0027;\n\n          const emptyBtn = document.getElementById(\u0027empty-clear-filters-btn\u0027);\n          if (emptyBtn) {\n            emptyBtn.addEventListener(\u0027click\u0027, clearAllFilters);\n          }\n          return;\n        }\n\n        grid.innerHTML = filtered.map(function (product) {\n          const isWishlisted = wishlistIds.indexOf(product.id) !== -1;\n          const isCompared = compareIds.indexOf(product.id) !== -1;\n          const specsPreview = Array.isArray(product.specs) ? product.specs.slice(0, 2).join(\u0027 • \u0027) : \u0027\u0027;\n          const badgeHtml = product.badge\n            ? \u0027\u003cspan class=\"badge badge-\u0027 + esc(product.badgeType || \u0027sale\u0027) + \u0027 product-badge-tag\"\u003e\u0027 + esc(product.badge) + \u0027\u003c/span\u003e\u0027\n            : \u0027\u0027;\n          const origHtml = product.originalPrice \u0026\u0026 product.originalPrice \u003e product.price\n            ? \u0027\u003cspan class=\"product-price-orig\"\u003e\u0027 + fmtPKR(product.originalPrice) + \u0027\u003c/span\u003e\u0027\n            : \u0027\u0027;\n          const detailUrl = \u0027product-detail.html?id=\u0027 + encodeURIComponent(product.id);\n\n          return \u0027\u003carticle class=\"product-card catalog-product-card card-hover\" data-product-id=\"\u0027 + product.id + \u0027\"\u003e\u0027 +\n            \u0027\u003cdiv class=\"product-thumb-wrapper\"\u003e\u0027 +\n              badgeHtml +\n              \u0027\u003cbutton type=\"button\" class=\"wishlist-icon-btn \u0027 + (isWishlisted ? \u0027is-wishlisted\u0027 : \u0027\u0027) + \u0027\" data-wishlist-id=\"\u0027 + product.id + \u0027\" aria-label=\"Toggle wishlist for \u0027 + esc(product.name) + \u0027\" title=\"Save to Wishlist\"\u003e\u0027 +\n                \u0027\u003csvg width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"\u0027 + (isWishlisted ? \u0027currentColor\u0027 : \u0027none\u0027) + \u0027\" stroke=\"currentColor\" stroke-width=\"2\"\u003e\u003cpath d=\"M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z\"/\u003e\u003c/svg\u003e\u0027 +\n              \u0027\u003c/button\u003e\u0027 +\n              \u0027\u003ca href=\"\u0027 + detailUrl + \u0027\" class=\"detail-nav-link\" data-detail-id=\"\u0027 + product.id + \u0027\" style=\"width:100%;height:100%;display:block;\"\u003e\u0027 +\n                \u0027\u003cimg src=\"\u0027 + esc(product.image) + \u0027\" alt=\"\u0027 + esc(product.name) + \u0027\" class=\"product-img\" loading=\"lazy\" onerror=\"this.onerror=null;this.src=\\\u0027\u0027 + FALLBACK_IMG + \u0027\\\u0027;\"\u003e\u0027 +\n              \u0027\u003c/a\u003e\u0027 +\n              (specsPreview ? \u0027\u003cdiv class=\"product-quick-specs\"\u003e\u0027 + esc(specsPreview) + \u0027\u003c/div\u003e\u0027 : \u0027\u0027) +\n            \u0027\u003c/div\u003e\u0027 +\n\n            \u0027\u003cdiv class=\"product-body\"\u003e\u0027 +\n              \u0027\u003cdiv class=\"catalog-card-top-meta\"\u003e\u0027 +\n                \u0027\u003cspan class=\"product-brand\" style=\"margin-bottom:0;\"\u003e\u0027 + esc(product.brand) + \u0027\u003c/span\u003e\u0027 +\n                \u0027\u003cspan class=\"catalog-category-pill\"\u003e\u0027 + esc(product.categoryLabel || product.category) + \u0027\u003c/span\u003e\u0027 +\n              \u0027\u003c/div\u003e\u0027 +\n\n              \u0027\u003ca href=\"\u0027 + detailUrl + \u0027\" class=\"catalog-product-title-link detail-nav-link\" data-detail-id=\"\u0027 + product.id + \u0027\"\u003e\u0027 +\n                \u0027\u003ch3 class=\"product-title\" title=\"\u0027 + esc(product.name) + \u0027\"\u003e\u0027 + esc(product.name) + \u0027\u003c/h3\u003e\u0027 +\n              \u0027\u003c/a\u003e\u0027 +\n\n              \u0027\u003cdiv class=\"product-rating-row\"\u003e\u0027 +\n                \u0027\u003cdiv class=\"stars-container\" aria-label=\"Rated \u0027 + product.rating + \u0027 out of 5\"\u003e\u0027 + renderStars(product.rating) + \u0027\u003c/div\u003e\u0027 +\n                \u0027\u003cspan style=\"font-weight:600;color:var(--text-primary);font-size:0.78rem;\"\u003e\u0027 + Number(product.rating).toFixed(1) + \u0027\u003c/span\u003e\u0027 +\n                \u0027\u003cspan class=\"rating-count\"\u003e(\u0027 + (product.reviewsCount || 0) + \u0027)\u003c/span\u003e\u0027 +\n              \u0027\u003c/div\u003e\u0027 +\n\n              \u0027\u003cdiv class=\"catalog-card-actions\"\u003e\u0027 +\n                \u0027\u003cdiv class=\"catalog-price-row\"\u003e\u0027 +\n                  \u0027\u003cdiv class=\"product-price-box\"\u003e\u0027 +\n                    \u0027\u003cspan class=\"product-price-current\"\u003e\u0027 + fmtPKR(product.price) + \u0027\u003c/span\u003e\u0027 +\n                    origHtml +\n                  \u0027\u003c/div\u003e\u0027 +\n                  \u0027\u003cspan class=\"badge badge-stock\" style=\"font-size:0.7rem;\"\u003e\u0027 + (product.inStock ? \u0027In Stock\u0027 : \u0027Out of Stock\u0027) + \u0027\u003c/span\u003e\u0027 +\n                \u0027\u003c/div\u003e\u0027 +\n\n                \u0027\u003cdiv class=\"catalog-btn-row\"\u003e\u0027 +\n                  \u0027\u003cbutton type=\"button\" class=\"btn btn-primary btn-sm btn-add-cart\" data-add-id=\"\u0027 + product.id + \u0027\"\u003e\u0027 +\n                    \u0027\u003csvg width=\"14\" height=\"14\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.5\"\u003e\u003cpath d=\"M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z\"/\u003e\u003cpath d=\"M3 6h18\"/\u003e\u003cpath d=\"M16 10a4 4 0 0 1-8 0\"/\u003e\u003c/svg\u003e\u0027 +\n                    \u0027Add to Cart\u0027 +\n                  \u0027\u003c/button\u003e\u0027 +\n                  \u0027\u003cbutton type=\"button\" class=\"btn-compare-mini \u0027 + (isCompared ? \u0027is-compared\u0027 : \u0027\u0027) + \u0027\" data-compare-id=\"\u0027 + product.id + \u0027\" title=\"Add to Compare\"\u003e\u0027 +\n                    (isCompared ? \u0027✓ Compare\u0027 : \u0027+ Compare\u0027) +\n                  \u0027\u003c/button\u003e\u0027 +\n                \u0027\u003c/div\u003e\u0027 +\n\n                \u0027\u003ca href=\"\u0027 + detailUrl + \u0027\" class=\"btn btn-outline btn-sm btn-block detail-nav-link\" data-detail-id=\"\u0027 + product.id + \u0027\"\u003eView Details\u003c/a\u003e\u0027 +\n              \u0027\u003c/div\u003e\u0027 +\n            \u0027\u003c/div\u003e\u0027 +\n          \u0027\u003c/article\u003e\u0027;\n        }).join(\u0027\u0027);\n\n        grid.querySelectorAll(\u0027[data-add-id]\u0027).forEach(function (btn) {\n          btn.addEventListener(\u0027click\u0027, function () {\n            const pid = Number(btn.getAttribute(\u0027data-add-id\u0027));\n            if (typeof window.addToCart === \u0027function\u0027) {\n              window.addToCart(pid, 1);\n            }\n          });\n        });\n\n        grid.querySelectorAll(\u0027[data-wishlist-id]\u0027).forEach(function (btn) {\n          btn.addEventListener(\u0027click\u0027, function () {\n            const pid = Number(btn.getAttribute(\u0027data-wishlist-id\u0027));\n            handleWishlist(pid);\n            renderProducts();\n          });\n        });\n\n        grid.querySelectorAll(\u0027[data-compare-id]\u0027).forEach(function (btn) {\n          btn.addEventListener(\u0027click\u0027, function () {\n            const pid = Number(btn.getAttribute(\u0027data-compare-id\u0027));\n            toggleCompare(pid);\n          });\n        });\n\n        grid.querySelectorAll(\u0027.detail-nav-link\u0027).forEach(function (link) {\n          link.addEventListener(\u0027click\u0027, function () {\n            const pid = link.getAttribute(\u0027data-detail-id\u0027);\n            if (pid) {\n              try {\n                localStorage.setItem(SELECTED_PRODUCT_KEY, String(pid));\n              } catch (e) {\n                /* ignore storage errors */\n              }\n            }\n          });\n        });\n      }\n\n      function setupMobileSidebar() {\n        const sidebar = document.getElementById(\u0027filter-sidebar\u0027);\n        const backdrop = document.getElementById(\u0027filter-backdrop\u0027);\n        const openBtn = document.getElementById(\u0027mobile-filter-toggle-btn\u0027);\n        const closeBtn = document.getElementById(\u0027sidebar-mobile-close\u0027);\n\n        function openSidebar() {\n          if (sidebar) sidebar.classList.add(\u0027is-open\u0027);\n          if (backdrop) backdrop.classList.add(\u0027is-open\u0027);\n          if (openBtn) openBtn.setAttribute(\u0027aria-expanded\u0027, \u0027true\u0027);\n          document.body.style.overflow = \u0027hidden\u0027;\n        }\n\n        function closeSidebar() {\n          if (sidebar) sidebar.classList.remove(\u0027is-open\u0027);\n          if (backdrop) backdrop.classList.remove(\u0027is-open\u0027);\n          if (openBtn) openBtn.setAttribute(\u0027aria-expanded\u0027, \u0027false\u0027);\n          document.body.style.overflow = \u0027\u0027;\n        }\n\n        if (openBtn) openBtn.addEventListener(\u0027click\u0027, openSidebar);\n        if (closeBtn) closeBtn.addEventListener(\u0027click\u0027, closeSidebar);\n        if (backdrop) backdrop.addEventListener(\u0027click\u0027, closeSidebar);\n        document.addEventListener(\u0027keydown\u0027, function (e) {\n          if (e.key === \u0027Escape\u0027) closeSidebar();\n        });\n      }\n\n      document.addEventListener(\u0027DOMContentLoaded\u0027, function () {\n        initFromUrl();\n        renderCategories();\n        renderBrandCheckboxes();\n        setupPriceSliders();\n        setupMobileSidebar();\n        updateCompareCounter();\n\n        const searchInput = document.getElementById(\u0027catalog-search-input\u0027);\n        if (searchInput) {\n          searchInput.addEventListener(\u0027input\u0027, function (e) {\n            state.search = e.target.value.trim();\n            renderProducts();\n          });\n        }\n\n        const sortSelect = document.getElementById(\u0027catalog-sort-select\u0027);\n        if (sortSelect) {\n          sortSelect.addEventListener(\u0027change\u0027, function (e) {\n            state.sort = e.target.value;\n            renderProducts();\n          });\n        }\n\n        const clearSidebarBtn = document.getElementById(\u0027clear-all-sidebar-btn\u0027);\n        const clearToolbarBtn = document.getElementById(\u0027clear-all-toolbar-btn\u0027);\n        if (clearSidebarBtn) clearSidebarBtn.addEventListener(\u0027click\u0027, clearAllFilters);\n        if (clearToolbarBtn) clearToolbarBtn.addEventListener(\u0027click\u0027, clearAllFilters);\n\n        renderProducts();\n      });\n    })();\n  \u003c/script\u003e\n\u003c/body\u003e\n\u003c/html\u003e\n","Overwrite":true,"Path":"C:\\Users\\Nadeem Iqbal\\Downloads\\TechVault-Website\\TechVault-Website\\pages\\components.html"}`

<details><summary>Step 28 (GENERIC) Details</summary>

``````
Created At: 2026-11-30T16:12:13+05:00
Completed At: 2026-11-30T16:12:30+05:00
Created At: 2026-11-30T16:12:13+05:00
Completed At: 2026-11-30T16:12:30+05:00
Created file.
``````
</details>

### Assistant Turn [Step 29 | 2026-11-30T11:12:30Z]

**Tool Calls:**
- `write_file`: `{"Content":"param(\n  [string]$RootDir = \"C:\\Users\\Nadeem Iqbal\\Downloads\\TechVault-Website\\TechVault-Website\",\n  [string]$PagePath = \"pages/components.html\"\n)\n\n$ErrorActionPreference = \"Stop\"\n\n# Pick random free port\n$tcpListener = [System.Net.Sockets.TcpListener]::new([System.Net.IPAddress]::Loopback, 0)\n$tcpListener.Start()\n$port = $tcpListener.LocalEndpoint.Port\n$tcpListener.Stop()\n\n# Start background PowerShell HTTP server job\n$serverJob = Start-Job -ScriptBlock {\n  param($root, $p)\n  $listener = [System.Net.HttpListener]::new()\n  $listener.Prefixes.Add(\"http://127.0.0.1:$p/\")\n  $listener.Start()\n  $mime = @{\n    \".html\" = \"text/html; charset=utf-8\"\n    \".css\"  = \"text/css; charset=utf-8\"\n    \".js\"   = \"application/javascript; charset=utf-8\"\n    \".png\"  = \"image/png\"\n    \".jpg\"  = \"image/jpeg\"\n    \".svg\"  = \"image/svg+xml\"\n  }\n  while ($listener.IsListening) {\n    try {\n      $ctx = $listener.GetContext()\n      $rel = $ctx.Request.Url.AbsolutePath.TrimStart(\u0027/\u0027)\n      if ([string]::IsNullOrEmpty($rel)) { $rel = \"index.html\" }\n      $full = [System.IO.Path]::GetFullPath((Join-Path $root $rel))\n      if ($full.StartsWith($root) -and (Test-Path $full -PathType Leaf)) {\n        $ext = [System.IO.Path]::GetExtension($full).ToLowerInvariant()\n        $ctx.Response.ContentType = if ($mime.ContainsKey($ext)) { $mime[$ext] } else { \"application/octet-stream\" }\n        $bytes = [System.IO.File]::ReadAllBytes($full)\n        $ctx.Response.ContentLength64 = $bytes.Length\n        $ctx.Response.OutputStream.Write($bytes, 0, $bytes.Length)\n      } else {\n        $ctx.Response.StatusCode = 404\n      }\n      $ctx.Response.Close()\n    } catch { break }\n  }\n} -ArgumentList $RootDir, $port\n\nStart-Sleep -Milliseconds 600\n\n# Pick CDP port\n$cdpTcp = [System.Net.Sockets.TcpListener]::new([System.Net.IPAddress]::Loopback, 0)\n$cdpTcp.Start()\n$cdpPort = $cdpTcp.LocalEndpoint.Port\n$cdpTcp.Stop()\n\n$userDataDir = Join-Path $env:TEMP (\"tv_chrome_\" + [guid]::NewGuid().ToString(\"N\"))\nNew-Item -ItemType Directory -Path $userDataDir -Force | Out-Null\n\n$chromePath = \"C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe\"\n$url = \"http://127.0.0.1:$port/$PagePath\"\n$proc = Start-Process -FilePath $chromePath -ArgumentList @(\n  \"--headless=new\",\n  \"--disable-gpu\",\n  \"--no-first-run\",\n  \"--remote-debugging-port=$cdpPort\",\n  \"--user-data-dir=$userDataDir\",\n  \"--window-size=1440,900\",\n  $url\n) -PassThru\n\nStart-Sleep -Seconds 2\n\ntry {\n  $targets = Invoke-RestMethod -Uri \"http://127.0.0.1:$cdpPort/json\"\n  $pageTarget = $targets | Where-Object { $_.type -eq \"page\" } | Select-Object -First 1\n  if (-not $pageTarget) { throw \"No page target found\" }\n\n  $ws = [System.Net.WebSockets.ClientWebSocket]::new()\n  $ct = [System.Threading.CancellationToken]::None\n  $ws.ConnectAsync([Uri]$pageTarget.webSocketDebuggerUrl, $ct).GetAwaiter().GetResult()\n\n  $script:msgId = 0\n  function Send-CDP($method, $params = @{}) {\n    $script:msgId++\n    $id = $script:msgId\n    $payload = @{ id = $id; method = $method; params = $params } | ConvertTo-Json -Depth 10 -Compress\n    $bytes = [System.Text.Encoding]::UTF8.GetBytes($payload)\n    $seg = [System.ArraySegment[byte]]::new($bytes)\n    $ws.SendAsync($seg, [System.Net.WebSockets.WebSocketMessageType]::Text, $true, $ct).GetAwaiter().GetResult()\n\n    $buf = New-Object byte[] 65536\n    while ($true) {\n      $ms = New-Object System.IO.MemoryStream\n      do {\n        $rseg = [System.ArraySegment[byte]]::new($buf)\n        $res = $ws.ReceiveAsync($rseg, $ct).GetAwaiter().GetResult()\n        $ms.Write($buf, 0, $res.Count)\n      } while (-not $res.EndOfMessage)\n      $txt = [System.Text.Encoding]::UTF8.GetString($ms.ToArray())\n      $obj = $txt | ConvertFrom-Json\n      if ($obj.id -eq $id) { return $obj }\n    }\n  }\n\n  function Eval-JS($expr) {\n    $res = Send-CDP \"Runtime.evaluate\" @{ expression = $expr; returnByValue = $true; awaitPromise = $true }\n    if ($res.result.exceptionDetails) {\n      throw (\"JS Exception: \" + ($res.result.exceptionDetails | ConvertTo-Json -Depth 5))\n    }\n    return $res.result.result.value\n  }\n\n  $null = Send-CDP \"Runtime.enable\"\n  $null = Send-CDP \"Page.enable\"\n  Start-Sleep -Seconds 1\n\n  # Install console/error listener and wait briefly\n  $jsTest = @\u0027\n(function() {\n  const results = {};\n  results.title = document.title;\n  results.cardsInitial = document.querySelectorAll(\u0027.catalog-product-card\u0027).length;\n  results.countTextInitial = document.getElementById(\u0027results-count-text\u0027).textContent.trim();\n\n  // Check 4-column desktop grid computed style\n  const grid = document.getElementById(\u0027catalog-products-grid\u0027);\n  const cols = getComputedStyle(grid).gridTemplateColumns.split(\u0027 \u0027).length;\n  results.desktopGridCols = cols;\n\n  // Test GPU category\n  document.querySelector(\u0027[data-cat=\"gpus\"]\u0027).click();\n  results.cardsGPU = document.querySelectorAll(\u0027.catalog-product-card\u0027).length;\n\n  // Test Motherboards empty state\n  document.querySelector(\u0027[data-cat=\"motherboards\"]\u0027).click();\n  results.cardsMobo = document.querySelectorAll(\u0027.catalog-product-card\u0027).length;\n  results.emptyStateMobo = !!document.querySelector(\u0027.products-empty-state\u0027);\n\n  // Reset all\n  document.getElementById(\u0027clear-all-toolbar-btn\u0027).click();\n  results.cardsAfterClear = document.querySelectorAll(\u0027.catalog-product-card\u0027).length;\n\n  // Test sorting price asc / desc\n  const sortEl = document.getElementById(\u0027catalog-sort-select\u0027);\n  sortEl.value = \u0027price-asc\u0027;\n  sortEl.dispatchEvent(new Event(\u0027change\u0027));\n  const firstAsc = document.querySelector(\u0027.catalog-product-card .product-price-current\u0027).textContent.trim();\n  sortEl.value = \u0027price-desc\u0027;\n  sortEl.dispatchEvent(new Event(\u0027change\u0027));\n  const firstDesc = document.querySelector(\u0027.catalog-product-card .product-price-current\u0027).textContent.trim();\n  results.sortAscFirst = firstAsc;\n  results.sortDescFirst = firstDesc;\n\n  // Test brand checkbox (AMD)\n  const amdChk = Array.from(document.querySelectorAll(\u0027.brand-checkbox-input\u0027)).find(c =\u003e c.value === \u0027AMD\u0027);\n  amdChk.click();\n  results.cardsAMD = document.querySelectorAll(\u0027.catalog-product-card\u0027).length;\n\n  // Clear and test search + price slider\n  document.getElementById(\u0027clear-all-toolbar-btn\u0027).click();\n  const minSlider = document.getElementById(\u0027price-min-slider\u0027);\n  minSlider.value = \u0027100000\u0027;\n  minSlider.dispatchEvent(new Event(\u0027input\u0027));\n  results.cardsMin100k = document.querySelectorAll(\u0027.catalog-product-card\u0027).length;\n\n  const searchInput = document.getElementById(\u0027catalog-search-input\u0027);\n  searchInput.value = \u0027Ryzen\u0027;\n  searchInput.dispatchEvent(new Event(\u0027input\u0027));\n  results.cardsMin100kPlusRyzen = document.querySelectorAll(\u0027.catalog-product-card\u0027).length;\n\n  // Clear and test Add to Cart + Wishlist + Detail href\n  document.getElementById(\u0027clear-all-toolbar-btn\u0027).click();\n  results.firstDetailHref = document.querySelector(\u0027.catalog-product-card a.detail-nav-link\u0027).getAttribute(\u0027href\u0027);\n  document.querySelector(\u0027[data-add-id=\"2\"]\u0027).click();\n  results.cartBadgeAfterAdd = document.querySelector(\u0027.cart-count-badge\u0027).textContent.trim();\n  results.cartStoredCount = JSON.parse(localStorage.getItem(\u0027techvault_cart_v1\u0027) || \u0027[]\u0027).length;\n\n  document.querySelector(\u0027[data-wishlist-id=\"2\"]\u0027).click();\n  results.wishlistStored = JSON.parse(localStorage.getItem(\u0027techvault_wishlist_v1\u0027) || \u0027[]\u0027);\n\n  return JSON.stringify(results, null, 2);\n})()\n\u0027@\n  $out = Eval-JS $jsTest\n  Write-Output \"=== FUNCTIONAL TEST RESULTS ===\"\n  Write-Output $out\n\n  # Check overflow across viewports\n  foreach ($vp in @(@(1440,900), @(1024,768), @(768,1024), @(390,844), @(320,640))) {\n    $null = Send-CDP \"Emulation.setDeviceMetricsOverride\" @{\n      width = $vp[0]; height = $vp[1]; deviceScaleFactor = 1; mobile = ($vp[0] -le 768)\n    }\n    Start-Sleep -Milliseconds 150\n    $ov = Eval-JS \"JSON.stringify({ w: window.innerWidth, docScrollW: document.documentElement.scrollWidth, overflowX: document.documentElement.scrollWidth \u003e window.innerWidth + 1, cols: getComputedStyle(document.getElementById(\u0027catalog-products-grid\u0027)).gridTemplateColumns.split(\u0027 \u0027).length, filterBtnVisible: getComputedStyle(document.getElementById(\u0027mobile-filter-toggle-btn\u0027)).display })\"\n    Write-Output \"VP $($vp[0])x$($vp[1]): $ov\"\n  }\n\n  $ws.Dispose()\n} finally {\n  if ($proc -and -not $proc.HasExited) { Stop-Process -Id $proc.Id -Force -ErrorAction SilentlyContinue }\n  if ($serverJob) { Stop-Job $serverJob -ErrorAction SilentlyContinue; Remove-Job $serverJob -Force -ErrorAction SilentlyContinue }\n  if (Test-Path $userDataDir) { Remove-Item $userDataDir -Recurse -Force -ErrorAction SilentlyContinue }\n}\n","Path":"C:\\Users\\Nadeem Iqbal\\.gemini\\antigravity-cli\\brain\\23021385-6932-45fb-9501-dfdc9a1527d7\\scratch\\verify_components.ps1"}`

<details><summary>Step 30 (GENERIC) Details</summary>

``````
Created At: 2026-11-30T16:12:46+05:00
Completed At: 2026-11-30T16:12:47+05:00
Created At: 2026-11-30T16:12:46+05:00
Completed At: 2026-11-30T16:12:47+05:00
Created file.
``````
</details>

### Assistant Turn [Step 31 | 2026-11-30T11:12:48Z]

**Tool Calls:**
- `run_command`: `{"CommandLine":"powershell -NoProfile -ExecutionPolicy Bypass -File \"C:\\Users\\Nadeem Iqbal\\.gemini\\antigravity-cli\\brain\\23021385-6932-45fb-9501-dfdc9a1527d7\\scratch\\verify_components.ps1\"","WaitMsBeforeAsync":10000,"toolSummary":"Verify components.html in headless Chrome"}`

<details><summary>Step 32 (GENERIC) Details</summary>

``````
Created At: 2026-11-30T16:12:51+05:00
Tool is running as a background task with task id: 23021385-6932-45fb-9501-dfdc9a1527d7/task-32
Task Description: powershell -NoProfile -ExecutionPolicy Bypass -File "C:\Users\Nadeem Iqbal\.gemini\antigravity-cli\brain\23021385-6932-45fb-9501-dfdc9a1527d7\scratch\verify_components.ps1"
Task logs are available at: file:///C:/Users/Nadeem%20Iqbal/.gemini/antigravity-cli/brain/23021385-6932-45fb-9501-dfdc9a1527d7/.system_generated/tasks/task-32.log
Log output:
<truncated 4 lines>
 "title": "PC Components Catalog | TechVault — Gaming Gear & PC Parts",
  "cardsInitial": 5,
  "countTextInitial": "Showing 5 of 5 PC components",
  "desktopGridCols": 4,
  "cardsGPU": 1,
  "cardsMobo": 0,
  "emptyStateMobo": true,
  "cardsAfterClear": 5,
  "sortAscFirst": "PKR 41,500",
  "sortDescFirst": "PKR 289,999",
  "cardsAMD": 1,
  "cardsMin100k": 2,
  "cardsMin100kPlusRyzen": 1,
  "firstDetailHref": "product-detail.html?id=1",
  "cartBadgeAfterAdd": "1",
  "cartStoredCount": 1,
  "wishlistStored": [
    2
  ]
}
VP 1440x900: {"w":1440,"docScrollW":1440,"overflowX":false,"cols":4,"filterBtnVisible":"none"}
VP 1024x768: {"w":1024,"docScrollW":1024,"overflowX":false,"cols":2,"filterBtnVisible":"flex"}
VP 768x1024: {"w":768,"docScrollW":768,"overflowX":false,"cols":2,"filterBtnVisible":"flex"}
VP 390x844: {"w":390,"docScrollW":390,"overflowX":false,"cols":1,"filterBtnVisible":"flex"}
VP 320x640: {"w":347,"docScrollW":347,"overflowX":false,"cols":1,"filterBtnVisible":"flex"}

YOU MUST TAKE ONE OF THE FOLLOWING TWO ACTIONS: A) either proceed to other relevant work (if any) or, B) simply update the user with a short message (that you have launched the command and will wait for it to finish) and end the turn.
 DO NOTHING ELSE.
``````
</details>

### Assistant Turn [Step 33 | 2026-11-30T11:13:06Z]

**Tool Calls:**
- `manage_task`: `{"Action":"list"}`

<details><summary>Step 34 (GENERIC) Details</summary>

``````
Created At: 2026-11-30T16:13:20+05:00
Completed At: 2026-11-30T16:13:20+05:00
Created At: 2026-11-30T16:13:20+05:00
Completed At: 2026-11-30T16:13:20+05:00
You have 1 background task(s) currently running:
[{"taskId":"23021385-6932-45fb-9501-dfdc9a1527d7/task-32","toolName":"run_command","toolSummary":"Verify components.html in headless Chrome","description":"powershell -NoProfile -ExecutionPolicy Bypass -File \"C:\\Users\\Nadeem Iqbal\\.gemini\\antigravity-cli\\brain\\23021385-6932-45fb-9501-dfdc9a1527d7\\scratch\\verify_components.ps1\"","startTime":"2026-11-30T11:12:51Z","logUri":"file:///C:/Users/Nadeem%20Iqbal/.gemini/antigravity-cli/brain/23021385-6932-45fb-9501-dfdc9a1527d7/.system_generated/tasks/task-32.log"}]
``````
</details>

### Assistant Turn [Step 35 | 2026-11-30T11:13:20Z]

**Tool Calls:**
- `manage_task`: `{"Action":"kill","TaskId":"23021385-6932-45fb-9501-dfdc9a1527d7/task-32"}`

<details><summary>Step 36 (GENERIC) Details</summary>

``````
Created At: 2026-11-30T16:13:25+05:00
Completed At: 2026-11-30T16:13:26+05:00
Created At: 2026-11-30T16:13:25+05:00
Completed At: 2026-11-30T16:13:26+05:00
Task "23021385-6932-45fb-9501-dfdc9a1527d7/task-32" cancelled.
``````
</details>

### Assistant Turn [Step 37 | 2026-11-30T11:13:26Z]

**Tool Calls:**
- `update_steps`: `{"steps":[{"status":"done","title":"Build and verify components catalog page"},{"status":"in_progress","title":"Build and verify product detail page"},{"status":"pending","title":"Build and verify hardware comparison page"},{"status":"pending","title":"Run end-to-end and responsive checks"}]}`
- `write_file`: `{"Content":"\u003c!DOCTYPE html\u003e\n\u003chtml lang=\"en\"\u003e\n\u003chead\u003e\n  \u003cmeta charset=\"UTF-8\"\u003e\n  \u003cmeta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"\u003e\n  \u003ctitle\u003eProduct Details \u0026amp; Specifications | TechVault — Gaming Gear \u0026amp; PC Parts\u003c/title\u003e\n  \u003cmeta name=\"description\" content=\"View detailed hardware specifications, PKR pricing, availability, and customer reviews for TechVault PC components and gaming gear.\"\u003e\n\n  \u003clink rel=\"icon\" type=\"image/png\" href=\"../assets/images/logo.png\"\u003e\n  \u003clink rel=\"stylesheet\" href=\"../css/style.css\"\u003e\n  \u003clink rel=\"stylesheet\" href=\"../css/pages.css\"\u003e\n\n  \u003cstyle\u003e\n    /* Page-specific styles for Product Details \u0026 Specification Sheet */\n    .pdp-topbar {\n      background-color: var(--bg-secondary);\n      border-bottom: 1px solid var(--border-light);\n      padding: 1rem 0;\n    }\n\n    .pdp-topbar-inner {\n      display: flex;\n      align-items: center;\n      justify-content: space-between;\n      gap: 1rem;\n      flex-wrap: wrap;\n    }\n\n    .pdp-breadcrumb {\n      display: flex;\n      align-items: center;\n      flex-wrap: wrap;\n      gap: 0.45rem;\n      font-size: 0.85rem;\n      color: var(--text-muted);\n    }\n\n    .pdp-breadcrumb a:hover {\n      color: var(--primary-color);\n    }\n\n    .pdp-breadcrumb-current {\n      color: var(--text-primary);\n      font-weight: 600;\n    }\n\n    .pdp-section {\n      padding: 2.5rem 0 4rem 0;\n      background-color: var(--bg-primary);\n    }\n\n    /* Main Product Hero Grid */\n    .pdp-hero-grid {\n      display: grid;\n      grid-template-columns: 1fr 1.1fr;\n      gap: 3rem;\n      align-items: start;\n      margin-bottom: 3.5rem;\n    }\n\n    /* Interactive Image Gallery */\n    .pdp-gallery {\n      position: sticky;\n      top: calc(var(--header-height) + 1.5rem);\n    }\n\n    .pdp-main-image-box {\n      position: relative;\n      background-color: var(--bg-secondary);\n      border: 1px solid var(--border-light);\n      border-radius: var(--radius-xl);\n      overflow: hidden;\n      aspect-ratio: 4 / 3;\n      display: flex;\n      align-items: center;\n      justify-content: center;\n      box-shadow: var(--shadow-sm);\n    }\n\n    .pdp-main-img {\n      width: 100%;\n      height: 100%;\n      object-fit: cover;\n      transition: transform 0.35s ease;\n      cursor: zoom-in;\n    }\n\n    .pdp-main-img.is-zoomed {\n      transform: scale(1.22);\n      cursor: zoom-out;\n    }\n\n    .pdp-gallery-badge {\n      position: absolute;\n      top: 16px;\n      left: 16px;\n      z-index: 2;\n    }\n\n    .pdp-zoom-hint {\n      position: absolute;\n      bottom: 14px;\n      right: 14px;\n      background-color: rgba(255, 255, 255, 0.92);\n      color: var(--text-primary);\n      border: 1px solid var(--border-light);\n      border-radius: var(--radius-full);\n      padding: 0.35rem 0.75rem;\n      font-size: 0.75rem;\n      font-weight: 600;\n      display: inline-flex;\n      align-items: center;\n      gap: 0.35rem;\n      box-shadow: var(--shadow-xs);\n    }\n\n    .pdp-thumbs-row {\n      display: flex;\n      align-items: center;\n      gap: 0.75rem;\n      margin-top: 1rem;\n      flex-wrap: wrap;\n    }\n\n    .pdp-thumb-btn {\n      width: 82px;\n      height: 68px;\n      border-radius: var(--radius-md);\n      border: 2px solid var(--border-light);\n      background-color: var(--bg-secondary);\n      overflow: hidden;\n      position: relative;\n      transition: all var(--transition-fast);\n      padding: 0;\n    }\n\n    .pdp-thumb-btn img {\n      width: 100%;\n      height: 100%;\n      object-fit: cover;\n    }\n\n    .pdp-thumb-btn.thumb-zoom-preview img {\n      transform: scale(1.35);\n    }\n\n    .pdp-thumb-btn:hover {\n      border-color: var(--border-dark);\n    }\n\n    .pdp-thumb-btn.active {\n      border-color: var(--primary-color);\n      box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.15);\n    }\n\n    .pdp-thumb-caption {\n      font-size: 0.78rem;\n      color: var(--text-muted);\n      margin-left: auto;\n    }\n\n    /* Product Info Column */\n    .pdp-info-col {\n      display: flex;\n      flex-direction: column;\n      gap: 1.25rem;\n    }\n\n    .pdp-meta-tags {\n      display: flex;\n      align-items: center;\n      gap: 0.6rem;\n      flex-wrap: wrap;\n    }\n\n    .pdp-brand-pill {\n      font-size: 0.78rem;\n      font-weight: 700;\n      text-transform: uppercase;\n      letter-spacing: 0.05em;\n      color: var(--primary-color);\n      background-color: var(--primary-subtle);\n      border: 1px solid var(--primary-border);\n      padding: 0.25rem 0.7rem;\n      border-radius: var(--radius-full);\n    }\n\n    .pdp-category-pill {\n      font-size: 0.78rem;\n      font-weight: 600;\n      color: var(--text-secondary);\n      background-color: var(--bg-tertiary);\n      border: 1px solid var(--border-light);\n      padding: 0.25rem 0.7rem;\n      border-radius: var(--radius-full);\n    }\n\n    .pdp-sku-text {\n      font-family: monospace;\n      font-size: 0.78rem;\n      color: var(--text-muted);\n    }\n\n    .pdp-title {\n      font-size: 2rem;\n      line-height: 1.2;\n      color: var(--text-primary);\n    }\n\n    .pdp-rating-bar {\n      display: flex;\n      align-items: center;\n      gap: 0.75rem;\n      flex-wrap: wrap;\n      font-size: 0.9rem;\n    }\n\n    .pdp-rating-score {\n      font-weight: 700;\n      color: var(--text-primary);\n    }\n\n    .pdp-reviews-link {\n      color: var(--primary-color);\n      font-weight: 600;\n    }\n\n    .pdp-reviews-link:hover {\n      text-decoration: underline;\n    }\n\n    .pdp-price-card {\n      background-color: var(--bg-secondary);\n      border: 1px solid var(--border-light);\n      border-radius: var(--radius-lg);\n      padding: 1.25rem 1.4rem;\n    }\n\n    .pdp-price-row {\n      display: flex;\n      align-items: baseline;\n      gap: 0.85rem;\n      flex-wrap: wrap;\n      margin-bottom: 0.5rem;\n    }\n\n    .pdp-price-current {\n      font-family: var(--font-heading);\n      font-size: 2rem;\n      font-weight: 800;\n      color: var(--text-primary);\n      font-variant-numeric: tabular-nums;\n    }\n\n    .pdp-price-orig {\n      font-size: 1.1rem;\n      color: var(--text-light);\n      text-decoration: line-through;\n      font-variant-numeric: tabular-nums;\n    }\n\n    .pdp-availability-row {\n      display: flex;\n      align-items: center;\n      gap: 0.75rem;\n      flex-wrap: wrap;\n      font-size: 0.85rem;\n    }\n\n    .pdp-description {\n      font-size: 1rem;\n      line-height: 1.7;\n      color: var(--text-secondary);\n    }\n\n    .pdp-highlights-box {\n      border: 1px solid var(--border-light);\n      border-radius: var(--radius-lg);\n      padding: 1.1rem 1.25rem;\n      background-color: var(--bg-surface);\n    }\n\n    .pdp-highlights-title {\n      font-size: 0.85rem;\n      text-transform: uppercase;\n      letter-spacing: 0.05em;\n      color: var(--text-muted);\n      margin-bottom: 0.75rem;\n    }\n\n    .pdp-highlights-list {\n      display: grid;\n      grid-template-columns: repeat(2, minmax(0, 1fr));\n      gap: 0.6rem;\n    }\n\n    .pdp-highlight-item {\n      display: flex;\n      align-items: center;\n      gap: 0.5rem;\n      font-size: 0.875rem;\n      font-weight: 500;\n      color: var(--text-primary);\n    }\n\n    .pdp-highlight-item svg {\n      color: var(--color-success);\n      flex-shrink: 0;\n    }\n\n    /* Purchase Controls */\n    .pdp-actions-box {\n      display: flex;\n      flex-direction: column;\n      gap: 0.85rem;\n      padding-top: 0.5rem;\n    }\n\n    .pdp-primary-actions {\n      display: flex;\n      align-items: stretch;\n      gap: 0.75rem;\n      flex-wrap: wrap;\n    }\n\n    .pdp-qty-control {\n      display: inline-flex;\n      align-items: center;\n      border: 1px solid var(--border-medium);\n      border-radius: var(--radius-md);\n      background-color: var(--bg-surface);\n      overflow: hidden;\n    }\n\n    .pdp-qty-btn {\n      width: 40px;\n      height: 46px;\n      display: inline-flex;\n      align-items: center;\n      justify-content: center;\n      font-size: 1.1rem;\n      font-weight: 700;\n      color: var(--text-primary);\n    }\n\n    .pdp-qty-btn:hover {\n      background-color: var(--bg-secondary);\n    }\n\n    .pdp-qty-val {\n      min-width: 42px;\n      text-align: center;\n      font-weight: 700;\n      color: var(--text-primary);\n    }\n\n    .pdp-add-cart-btn {\n      flex: 1;\n      min-width: 190px;\n      min-height: 46px;\n    }\n\n    .pdp-secondary-actions {\n      display: flex;\n      align-items: center;\n      gap: 0.75rem;\n      flex-wrap: wrap;\n    }\n\n    .pdp-wishlist-btn.is-wishlisted {\n      background-color: var(--color-danger-bg);\n      color: var(--color-danger);\n      border-color: var(--color-danger-border);\n    }\n\n    /* Specifications \u0026 Reviews Panels */\n    .pdp-block-card {\n      background-color: var(--bg-surface);\n      border: 1px solid var(--border-light);\n      border-radius: var(--radius-xl);\n      padding: 2rem;\n      box-shadow: var(--shadow-xs);\n      margin-bottom: 2.5rem;\n    }\n\n    .pdp-block-header {\n      display: flex;\n      align-items: flex-end;\n      justify-content: space-between;\n      gap: 1rem;\n      flex-wrap: wrap;\n      padding-bottom: 1.25rem;\n      margin-bottom: 1.5rem;\n      border-bottom: 1px solid var(--border-light);\n    }\n\n    .pdp-block-header h2 {\n      font-size: 1.5rem;\n    }\n\n    .specs-table-wrap {\n      overflow-x: auto;\n    }\n\n    .specs-table {\n      width: 100%;\n      border-collapse: collapse;\n    }\n\n    .specs-table th,\n    .specs-table td {\n      padding: 0.9rem 1rem;\n      border-bottom: 1px solid var(--border-light);\n      text-align: left;\n      font-size: 0.925rem;\n    }\n\n    .specs-table tr:last-child th,\n    .specs-table tr:last-child td {\n      border-bottom: none;\n    }\n\n    .specs-table tr:nth-child(even) {\n      background-color: var(--bg-secondary);\n    }\n\n    .specs-table th {\n      width: 34%;\n      color: var(--text-muted);\n      font-weight: 600;\n    }\n\n    .specs-table td {\n      color: var(--text-primary);\n      font-weight: 600;\n    }\n\n    .spec-unavailable {\n      display: inline-flex;\n      align-items: center;\n      gap: 0.35rem;\n      font-size: 0.8rem;\n      font-weight: 500;\n      color: var(--text-muted);\n      background-color: var(--bg-tertiary);\n      border: 1px solid var(--border-light);\n      padding: 0.2rem 0.6rem;\n      border-radius: var(--radius-full);\n    }\n\n    /* Reviews Section */\n    .reviews-summary-grid {\n      display: grid;\n      grid-template-columns: 280px minmax(0, 1fr);\n      gap: 2rem;\n      margin-bottom: 2rem;\n      padding: 1.5rem;\n      background-color: var(--bg-secondary);\n      border: 1px solid var(--border-light);\n      border-radius: var(--radius-lg);\n    }\n\n    .reviews-avg-box {\n      display: flex;\n      flex-direction: column;\n      justify-content: center;\n      align-items: flex-start;\n      gap: 0.4rem;\n    }\n\n    .reviews-big-score {\n      font-family: var(--font-heading);\n      font-size: 2.75rem;\n      font-weight: 800;\n      color: var(--text-primary);\n      line-height: 1;\n    }\n\n    .demo-notice-banner {\n      display: flex;\n      align-items: flex-start;\n      gap: 0.75rem;\n      padding: 0.9rem 1.1rem;\n      background-color: var(--color-warning-bg);\n      border: 1px solid var(--border-light);\n      border-left: 4px solid var(--color-warning);\n      border-radius: var(--radius-md);\n      font-size: 0.85rem;\n      color: var(--text-secondary);\n      margin-bottom: 1.5rem;\n    }\n\n    .pdp-reviews-list {\n      display: grid;\n      grid-template-columns: repeat(3, minmax(0, 1fr));\n      gap: 1.25rem;\n    }\n\n    .pdp-review-card {\n      background-color: var(--bg-secondary);\n      border: 1px solid var(--border-light);\n      border-radius: var(--radius-lg);\n      padding: 1.35rem;\n      display: flex;\n      flex-direction: column;\n      gap: 0.65rem;\n    }\n\n    .pdp-review-top {\n      display: flex;\n      align-items: center;\n      justify-content: space-between;\n      gap: 0.5rem;\n      flex-wrap: wrap;\n    }\n\n    .demo-tag {\n      font-size: 0.68rem;\n      font-weight: 700;\n      text-transform: uppercase;\n      letter-spacing: 0.04em;\n      padding: 0.15rem 0.5rem;\n      border-radius: var(--radius-full);\n      background-color: var(--color-warning-bg);\n      color: var(--text-primary);\n      border: 1px solid var(--border-medium);\n    }\n\n    .pdp-review-title {\n      font-size: 1rem;\n      color: var(--text-primary);\n    }\n\n    .pdp-review-comment {\n      font-size: 0.875rem;\n      line-height: 1.6;\n      color: var(--text-secondary);\n      flex: 1;\n    }\n\n    .pdp-review-footer {\n      display: flex;\n      align-items: center;\n      justify-content: space-between;\n      gap: 0.5rem;\n      padding-top: 0.75rem;\n      border-top: 1px solid var(--border-light);\n      font-size: 0.78rem;\n      color: var(--text-muted);\n    }\n\n    /* Related Products */\n    .related-grid {\n      display: grid;\n      grid-template-columns: repeat(4, minmax(0, 1fr));\n      gap: 1.25rem;\n    }\n\n    /* Error State */\n    .pdp-error-card {\n      max-width: 680px;\n      margin: 2rem auto;\n      background-color: var(--bg-surface);\n      border: 1px solid var(--border-light);\n      border-radius: var(--radius-xl);\n      padding: 3rem 2rem;\n      text-align: center;\n      box-shadow: var(--shadow-sm);\n    }\n\n    .pdp-error-icon {\n      width: 68px;\n      height: 68px;\n      border-radius: var(--radius-full);\n      background-color: var(--color-danger-bg);\n      color: var(--color-danger);\n      border: 1px solid var(--color-danger-border);\n      display: flex;\n      align-items: center;\n      justify-content: center;\n      margin: 0 auto 1.25rem auto;\n    }\n\n    .pdp-error-actions {\n      display: flex;\n      align-items: center;\n      justify-content: center;\n      gap: 0.75rem;\n      flex-wrap: wrap;\n      margin-top: 1.5rem;\n    }\n\n    @media (max-width: 1100px) {\n      .related-grid {\n        grid-template-columns: repeat(2, minmax(0, 1fr));\n      }\n      .pdp-reviews-list {\n        grid-template-columns: 1fr;\n      }\n    }\n\n    @media (max-width: 900px) {\n      .pdp-hero-grid {\n        grid-template-columns: 1fr;\n        gap: 2rem;\n      }\n\n      .pdp-gallery {\n        position: static;\n      }\n\n      .reviews-summary-grid {\n        grid-template-columns: 1fr;\n        gap: 1.25rem;\n      }\n    }\n\n    @media (max-width: 640px) {\n      .pdp-title {\n        font-size: 1.55rem;\n      }\n\n      .pdp-price-current {\n        font-size: 1.6rem;\n      }\n\n      .pdp-highlights-list {\n        grid-template-columns: 1fr;\n      }\n\n      .pdp-block-card {\n        padding: 1.35rem 1.1rem;\n      }\n\n      .related-grid {\n        grid-template-columns: 1fr;\n      }\n    }\n  \u003c/style\u003e\n\u003c/head\u003e\n\u003cbody\u003e\n\n  \u003c!-- ================= ANNOUNCEMENT BAR ================= --\u003e\n  \u003caside class=\"announcement-bar\" role=\"region\" aria-label=\"Announcement\"\u003e\n    \u003cdiv class=\"container\"\u003e\n      \u003cdiv class=\"announcement-text\"\u003e\n        \u003cspan class=\"announcement-badge\"\u003eCAMPUS HUB\u003c/span\u003e\n        \u003cspan id=\"announcement-dynamic-text\"\u003eFree express shipping on PC builds over PKR 25,000 • 2-Year Official Brand Warranty\u003c/span\u003e\n      \u003c/div\u003e\n      \u003cdiv class=\"announcement-contact\"\u003e\n        \u003cspan\u003eHelpline: \u003ca href=\"tel:+924235789911\" class=\"dynamic-phone-link\"\u003e+92 (0) 42 3578 9911\u003c/a\u003e\u003c/span\u003e\n        \u003cspan\u003e•\u003c/span\u003e\n        \u003ca href=\"contact.html\"\u003eStore Locator\u003c/a\u003e\n      \u003c/div\u003e\n    \u003c/div\u003e\n  \u003c/aside\u003e\n\n  \u003c!-- ================= STICKY NAVBAR ================= --\u003e\n  \u003cheader class=\"site-header\"\u003e\n    \u003cdiv class=\"container\"\u003e\n      \u003cnav class=\"navbar\" aria-label=\"Main Navigation\"\u003e\n\n        \u003ca href=\"../index.html\" class=\"brand-logo-link\" aria-label=\"TechVault Home\"\u003e\n          \u003cimg src=\"../assets/images/logo.png\" alt=\"TechVault Logo\" class=\"brand-logo-image\" onerror=\"this.style.display=\u0027none\u0027; if(this.nextElementSibling) this.nextElementSibling.style.display=\u0027flex\u0027;\"\u003e\n          \u003cdiv class=\"brand-text-fallback\"\u003e\n            \u003cspan class=\"brand-title\"\u003e\u003cspan\u003eTech\u003c/span\u003eVault\u003c/span\u003e\n            \u003cspan class=\"brand-sub\"\u003eGaming Gear \u0026amp; PC Parts\u003c/span\u003e\n          \u003c/div\u003e\n        \u003c/a\u003e\n\n        \u003cul class=\"nav-menu\"\u003e\n          \u003cli class=\"nav-item\"\u003e\n            \u003ca href=\"../index.html\" class=\"nav-link\"\u003eHome\u003c/a\u003e\n          \u003c/li\u003e\n          \u003cli class=\"nav-item has-dropdown\"\u003e\n            \u003ca href=\"gpus.html\" class=\"nav-link\"\u003e\n              Shop Hardware\n              \u003csvg class=\"dropdown-arrow\" width=\"14\" height=\"14\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"\u003e\u003cpath d=\"m6 9 6 6 6-6\"/\u003e\u003c/svg\u003e\n            \u003c/a\u003e\n            \u003cdiv class=\"dropdown-menu\"\u003e\n              \u003ca href=\"gpus.html\" class=\"dropdown-item\"\u003eGraphics Cards (GPUs)\u003c/a\u003e\n              \u003ca href=\"processors.html\" class=\"dropdown-item\"\u003eProcessors (CPUs)\u003c/a\u003e\n              \u003ca href=\"peripherals.html\" class=\"dropdown-item\"\u003eKeyboards \u0026amp; Mice\u003c/a\u003e\n              \u003ca href=\"monitors.html\" class=\"dropdown-item\"\u003eGaming Monitors\u003c/a\u003e\n              \u003ca href=\"pc-builder.html\" class=\"dropdown-item\" style=\"color: var(--primary-color); font-weight: 600;\"\u003eCustom PC Builder\u003c/a\u003e\n            \u003c/div\u003e\n          \u003c/li\u003e\n          \u003cli class=\"nav-item\"\u003e\n            \u003ca href=\"about.html\" class=\"nav-link\"\u003eAbout Us\u003c/a\u003e\n          \u003c/li\u003e\n          \u003cli class=\"nav-item\"\u003e\n            \u003ca href=\"contact.html\" class=\"nav-link\"\u003eContact \u0026amp; Support\u003c/a\u003e\n          \u003c/li\u003e\n        \u003c/ul\u003e\n\n        \u003cdiv class=\"nav-actions\"\u003e\n          \u003cbutton type=\"button\" class=\"nav-action-btn search-trigger-btn\" aria-label=\"Search\"\u003e\n            \u003csvg width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"\u003e\u003ccircle cx=\"11\" cy=\"11\" r=\"8\"/\u003e\u003cpath d=\"m21 21-4.3-4.3\"/\u003e\u003c/svg\u003e\n          \u003c/button\u003e\n          \u003ca href=\"contact.html\" class=\"nav-action-btn\" aria-label=\"Account\"\u003e\n            \u003csvg width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"\u003e\u003cpath d=\"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2\"/\u003e\u003ccircle cx=\"12\" cy=\"7\" r=\"4\"/\u003e\u003c/svg\u003e\n          \u003c/a\u003e\n          \u003cbutton type=\"button\" class=\"nav-action-btn cart-btn cart-trigger-btn\" aria-label=\"Cart\"\u003e\n            \u003csvg width=\"21\" height=\"21\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"\u003e\u003ccircle cx=\"8\" cy=\"21\" r=\"1\"/\u003e\u003ccircle cx=\"19\" cy=\"21\" r=\"1\"/\u003e\u003cpath d=\"M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12\"/\u003e\u003c/svg\u003e\n            \u003cspan class=\"cart-count-badge\" style=\"display: none;\"\u003e0\u003c/span\u003e\n          \u003c/button\u003e\n          \u003cbutton type=\"button\" class=\"mobile-menu-toggle\" id=\"mobile-menu-toggle\" aria-label=\"Menu\"\u003e\n            \u003csvg width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"\u003e\u003cline x1=\"4\" x2=\"20\" y1=\"12\" y2=\"12\"/\u003e\u003cline x1=\"4\" x2=\"20\" y1=\"6\" y2=\"6\"/\u003e\u003cline x1=\"4\" x2=\"20\" y1=\"18\" y2=\"18\"/\u003e\u003c/svg\u003e\n          \u003c/button\u003e\n        \u003c/div\u003e\n\n      \u003c/nav\u003e\n    \u003c/div\u003e\n  \u003c/header\u003e\n\n  \u003c!-- ================= SLIDE-OVER CART DRAWER ================= --\u003e\n  \u003cdiv class=\"cart-drawer-overlay\" id=\"cart-drawer-overlay\"\u003e\n    \u003cdiv class=\"cart-drawer\"\u003e\n      \u003cdiv class=\"cart-drawer-header\"\u003e\n        \u003ch3 class=\"cart-drawer-title\"\u003eYour Hardware Cart\u003c/h3\u003e\n        \u003cbutton type=\"button\" class=\"cart-drawer-close\" id=\"cart-drawer-close\"\u003e✕\u003c/button\u003e\n      \u003c/div\u003e\n      \u003cdiv class=\"cart-shipping-meter\"\u003e\n        \u003cdiv class=\"shipping-meter-text\" id=\"shipping-meter-status\"\u003eAdd PKR 25,000 for Free Express Delivery!\u003c/div\u003e\n        \u003cdiv class=\"shipping-progress-bg\"\u003e\n          \u003cdiv class=\"shipping-progress-fill\" id=\"shipping-meter-bar\"\u003e\u003c/div\u003e\n        \u003c/div\u003e\n      \u003c/div\u003e\n      \u003cdiv class=\"cart-drawer-body\"\u003e\n        \u003cdiv class=\"cart-empty-state\" id=\"cart-drawer-empty\"\u003e\n          \u003ch4\u003eYour cart is empty\u003c/h4\u003e\n          \u003cp\u003eExplore our catalog to add gaming components.\u003c/p\u003e\n          \u003ca href=\"../index.html#featured-products\" class=\"btn btn-primary btn-sm\"\u003eExplore Gear\u003c/a\u003e\n        \u003c/div\u003e\n        \u003cdiv id=\"cart-drawer-items\"\u003e\u003c/div\u003e\n      \u003c/div\u003e\n      \u003cdiv class=\"cart-drawer-footer\" id=\"cart-drawer-footer\" style=\"display: none;\"\u003e\n        \u003cdiv class=\"cart-subtotal-row\"\u003e\n          \u003cspan\u003eSubtotal\u003c/span\u003e\n          \u003cspan class=\"cart-subtotal-amount\" id=\"cart-drawer-subtotal\"\u003ePKR 0\u003c/span\u003e\n        \u003c/div\u003e\n        \u003cbutton type=\"button\" class=\"btn btn-primary btn-block btn-lg\" id=\"cart-drawer-checkout\"\u003eCheckout\u003c/button\u003e\n        \u003cbutton type=\"button\" class=\"btn btn-outline btn-block btn-sm\" id=\"cart-drawer-clear\" style=\"margin-top: 0.5rem;\"\u003eClear\u003c/button\u003e\n      \u003c/div\u003e\n    \u003c/div\u003e\n  \u003c/div\u003e\n\n  \u003c!-- ================= MOBILE DRAWER ================= --\u003e\n  \u003cdiv class=\"mobile-drawer-overlay\" id=\"mobile-drawer-overlay\"\u003e\n    \u003cdiv class=\"mobile-drawer\"\u003e\n      \u003cdiv class=\"mobile-drawer-header\"\u003e\n        \u003cspan class=\"brand-title\"\u003e\u003cspan\u003eTech\u003c/span\u003eVault\u003c/span\u003e\n        \u003cbutton type=\"button\" class=\"btn-icon\" id=\"mobile-drawer-close\"\u003e✕\u003c/button\u003e\n      \u003c/div\u003e\n      \u003cdiv class=\"mobile-drawer-nav\"\u003e\n        \u003ca href=\"../index.html\" class=\"mobile-nav-link\"\u003eHome\u003c/a\u003e\n        \u003ca href=\"gpus.html\" class=\"mobile-nav-link\"\u003eGraphics Cards\u003c/a\u003e\n        \u003ca href=\"processors.html\" class=\"mobile-nav-link\"\u003eProcessors\u003c/a\u003e\n        \u003ca href=\"peripherals.html\" class=\"mobile-nav-link\"\u003ePeripherals\u003c/a\u003e\n        \u003ca href=\"monitors.html\" class=\"mobile-nav-link\"\u003eMonitors\u003c/a\u003e\n        \u003ca href=\"pc-builder.html\" class=\"mobile-nav-link\" style=\"color: var(--primary-color);\"\u003ePC Builder\u003c/a\u003e\n        \u003ca href=\"about.html\" class=\"mobile-nav-link\"\u003eAbout Us\u003c/a\u003e\n        \u003ca href=\"contact.html\" class=\"mobile-nav-link\"\u003eContact \u0026amp; Support\u003c/a\u003e\n      \u003c/div\u003e\n    \u003c/div\u003e\n  \u003c/div\u003e\n\n  \u003c!-- ================= SEARCH MODAL ================= --\u003e\n  \u003cdiv class=\"search-modal-overlay\" id=\"search-modal-overlay\"\u003e\n    \u003cdiv class=\"search-modal\"\u003e\n      \u003cdiv class=\"search-input-wrapper\"\u003e\n        \u003cinput type=\"text\" id=\"global-search-input\" placeholder=\"Search hardware catalog...\"\u003e\n        \u003cbutton type=\"button\" class=\"btn-icon\" id=\"search-modal-close\"\u003e✕\u003c/button\u003e\n      \u003c/div\u003e\n      \u003cdiv class=\"search-results-container\" id=\"search-modal-results\"\u003e\u003c/div\u003e\n    \u003c/div\u003e\n  \u003c/div\u003e\n\n  \u003c!-- ================= MAIN CONTENT ================= --\u003e\n  \u003cmain id=\"page-content\"\u003e\n    \u003cdiv class=\"pdp-topbar\"\u003e\n      \u003cdiv class=\"container\"\u003e\n        \u003cdiv class=\"pdp-topbar-inner\"\u003e\n          \u003cnav class=\"pdp-breadcrumb\" id=\"pdp-breadcrumb\" aria-label=\"Breadcrumb\"\u003e\n            \u003ca href=\"../index.html\"\u003eHome\u003c/a\u003e\n            \u003cspan\u003e/\u003c/span\u003e\n            \u003ca href=\"components.html\"\u003eComponents\u003c/a\u003e\n            \u003cspan\u003e/\u003c/span\u003e\n            \u003cspan class=\"pdp-breadcrumb-current\"\u003eProduct Details\u003c/span\u003e\n          \u003c/nav\u003e\n          \u003ca href=\"components.html\" class=\"btn btn-secondary btn-sm\"\u003e\n            ← Back to Components\n          \u003c/a\u003e\n        \u003c/div\u003e\n      \u003c/div\u003e\n    \u003c/div\u003e\n\n    \u003csection class=\"pdp-section\"\u003e\n      \u003cdiv class=\"container\" id=\"pdp-root\"\u003e\n        \u003cp class=\"text-muted\"\u003eLoading product details...\u003c/p\u003e\n      \u003c/div\u003e\n    \u003c/section\u003e\n  \u003c/main\u003e\n\n  \u003c!-- ================= SHARED FOOTER ================= --\u003e\n  \u003cfooter class=\"site-footer\"\u003e\n    \u003cdiv class=\"container\"\u003e\n      \u003cdiv class=\"footer-top\"\u003e\n        \u003cdiv class=\"footer-brand\"\u003e\n          \u003ca href=\"../index.html\" class=\"footer-brand-logo\" aria-label=\"TechVault Home\"\u003e\n            \u003cimg src=\"../assets/images/logo-light.png\" alt=\"TechVault Logo\" class=\"footer-logo-image\" onerror=\"this.src=\u0027../assets/images/logo.png\u0027; this.style.filter=\u0027brightness(0) invert(1)\u0027;\"\u003e\n            \u003cspan class=\"brand-title footer-brand-fallback\" style=\"color: #FFFFFF;\"\u003e\u003cspan\u003eTech\u003c/span\u003eVault\u003c/span\u003e\n          \u003c/a\u003e\n          \u003cp\u003eVerified gaming hardware, custom rigs, and tournament peripherals with nationwide official warranty.\u003c/p\u003e\n        \u003c/div\u003e\n        \u003cdiv\u003e\n          \u003ch4 class=\"footer-col-title\"\u003eShop Hardware\u003c/h4\u003e\n          \u003cul class=\"footer-links\"\u003e\n            \u003cli\u003e\u003ca href=\"gpus.html\" class=\"footer-link\"\u003eGraphics Cards (GPUs)\u003c/a\u003e\u003c/li\u003e\n            \u003cli\u003e\u003ca href=\"processors.html\" class=\"footer-link\"\u003eProcessors (CPUs)\u003c/a\u003e\u003c/li\u003e\n            \u003cli\u003e\u003ca href=\"peripherals.html\" class=\"footer-link\"\u003eKeyboards \u0026amp; Mice\u003c/a\u003e\u003c/li\u003e\n            \u003cli\u003e\u003ca href=\"pc-builder.html\" class=\"footer-link\"\u003eCustom PC Builder\u003c/a\u003e\u003c/li\u003e\n          \u003c/ul\u003e\n        \u003c/div\u003e\n        \u003cdiv\u003e\n          \u003ch4 class=\"footer-col-title\"\u003eCustomer Support\u003c/h4\u003e\n          \u003cul class=\"footer-links\"\u003e\n            \u003cli\u003e\u003ca href=\"contact.html\" class=\"footer-link\"\u003eWarranty Lookup Tool\u003c/a\u003e\u003c/li\u003e\n            \u003cli\u003e\u003ca href=\"contact.html\" class=\"footer-link\"\u003eSupport \u0026amp; RMA Desk\u003c/a\u003e\u003c/li\u003e\n            \u003cli\u003e\u003ca href=\"contact.html#faqs\" class=\"footer-link\"\u003eHardware FAQs\u003c/a\u003e\u003c/li\u003e\n          \u003c/ul\u003e\n        \u003c/div\u003e\n        \u003cdiv\u003e\n          \u003ch4 class=\"footer-col-title\"\u003eAcademic Showcase\u003c/h4\u003e\n          \u003cp style=\"font-size: 0.85rem; color: #94A3B8;\"\u003eBuilt by TechVault Team for University Web Development Coursework.\u003c/p\u003e\n        \u003c/div\u003e\n      \u003c/div\u003e\n      \u003cdiv class=\"footer-bottom\"\u003e\n        \u003cdiv class=\"container\" style=\"padding: 0;\"\u003e\n          \u003cdiv class=\"footer-credit\"\u003e© 2026 TechVault Pakistan. Academic Showcase.\u003c/div\u003e\n          \u003cdiv class=\"footer-disclosure\"\u003e* Product visuals curated for university coursework purposes.\u003c/div\u003e\n        \u003c/div\u003e\n      \u003c/div\u003e\n    \u003c/div\u003e\n  \u003c/footer\u003e\n\n  \u003cdiv class=\"toast-container\" id=\"toast-container\"\u003e\u003c/div\u003e\n  \u003cscript src=\"../js/data.js\"\u003e\u003c/script\u003e\n  \u003cscript src=\"../js/main.js\"\u003e\u003c/script\u003e\n\n  \u003cscript\u003e\n    (function () {\n      \u0027use strict\u0027;\n\n      const SELECTED_PRODUCT_KEY = \u0027techvault_selected_product_id\u0027;\n      const WISHLIST_KEY = \u0027techvault_wishlist_v1\u0027;\n      const COMPARE_KEY = \u0027techvault_compare_ids_v1\u0027;\n\n      const FALLBACK_IMG = \"data:image/svg+xml,%3Csvg xmlns=\u0027http://www.w3.org/2000/svg\u0027 width=\u0027600\u0027 height=\u0027450\u0027 viewBox=\u00270 0 600 450\u0027%3E%3Crect width=\u0027600\u0027 height=\u0027450\u0027 fill=\u0027%23F1F5F9\u0027/%3E%3Ctext x=\u002750%25\u0027 y=\u002750%25\u0027 dominant-baseline=\u0027middle\u0027 text-anchor=\u0027middle\u0027 fill=\u0027%2364748B\u0027 font-family=\u0027sans-serif\u0027 font-size=\u002718\u0027%3EProduct Image Unavailable%3C/text%3E%3C/svg%3E\";\n\n      const catalog = Array.isArray(window.PRODUCTS) ? window.PRODUCTS : (typeof PRODUCTS !== \u0027undefined\u0027 ? PRODUCTS : []);\n      const esc = typeof window.escapeHtml === \u0027function\u0027 ? window.escapeHtml : function (s) {\n        return String(s || \u0027\u0027).replace(/\u0026/g, \u0027\u0026amp;\u0027).replace(/\u003c/g, \u0027\u0026lt;\u0027).replace(/\u003e/g, \u0027\u0026gt;\u0027).replace(/\"/g, \u0027\u0026quot;\u0027).replace(/\u0027/g, \u0027\u0026#039;\u0027);\n      };\n\n      function fmtPKR(val) {\n        return \u0027PKR \u0027 + Number(val || 0).toLocaleString(\u0027en-US\u0027);\n      }\n\n      function readStoredIds(key) {\n        try {\n          const parsed = JSON.parse(localStorage.getItem(key) || \u0027[]\u0027);\n          return Array.isArray(parsed) ? parsed.map(Number).filter(function (n) { return !isNaN(n); }) : [];\n        } catch (e) {\n          return [];\n        }\n      }\n\n      function writeStoredIds(key, ids) {\n        try {\n          localStorage.setItem(key, JSON.stringify(ids));\n        } catch (e) {\n          /* ignore storage errors */\n        }\n      }\n\n      function handleWishlist(product) {\n        if (typeof window.toggleWishlist === \u0027function\u0027) {\n          window.toggleWishlist(product.id);\n          return readStoredIds(WISHLIST_KEY).indexOf(product.id) !== -1;\n        }\n        const list = readStoredIds(WISHLIST_KEY);\n        const idx = list.indexOf(product.id);\n        let saved = false;\n        if (idx \u003e -1) {\n          list.splice(idx, 1);\n          if (typeof window.showToast === \u0027function\u0027) {\n            window.showToast(\u0027Removed \"\u0027 + product.name + \u0027\" from wishlist.\u0027, \u0027info\u0027);\n          }\n        } else {\n          list.push(product.id);\n          saved = true;\n          if (typeof window.showToast === \u0027function\u0027) {\n            window.showToast(\u0027Saved \"\u0027 + product.name + \u0027\" to your wishlist.\u0027, \u0027success\u0027);\n          }\n        }\n        writeStoredIds(WISHLIST_KEY, list);\n        return saved;\n      }\n\n      function renderStars(rating) {\n        const full = Math.round(Number(rating) || 0);\n        let s = \u0027\u0027;\n        for (let i = 1; i \u003c= 5; i++) {\n          s += i \u003c= full ? \u0027★\u0027 : \u0027☆\u0027;\n        }\n        return s;\n      }\n\n      function resolveSelectedProduct() {\n        const params = new URLSearchParams(window.location.search);\n        const hasUrlId = params.has(\u0027id\u0027);\n\n        if (hasUrlId) {\n          const rawId = (params.get(\u0027id\u0027) || \u0027\u0027).trim();\n          const numId = Number(rawId);\n          if (!rawId || isNaN(numId)) {\n            return { product: null, source: \u0027url-invalid\u0027, requestedId: rawId };\n          }\n          const found = catalog.find(function (p) { return p.id === numId; }) || null;\n          if (found) {\n            try {\n              localStorage.setItem(SELECTED_PRODUCT_KEY, String(found.id));\n            } catch (e) {\n              /* ignore storage errors */\n            }\n          }\n          return { product: found, source: found ? \u0027url\u0027 : \u0027url-not-found\u0027, requestedId: rawId };\n        }\n\n        let storedId = null;\n        try {\n          storedId = localStorage.getItem(SELECTED_PRODUCT_KEY);\n        } catch (e) {\n          storedId = null;\n        }\n\n        if (storedId) {\n          const foundStored = catalog.find(function (p) { return p.id === Number(storedId); }) || null;\n          if (foundStored) {\n            return { product: foundStored, source: \u0027localStorage\u0027, requestedId: storedId };\n          }\n        }\n\n        return { product: null, source: \u0027none\u0027, requestedId: null };\n      }\n\n      function buildCategorySpecRows(product) {\n        const specs = Array.isArray(product.specs) ? product.specs : [];\n        const joined = specs.join(\u0027 | \u0027);\n        const label = product.categoryLabel || \u0027\u0027;\n\n        function findMatch(regex) {\n          const m = joined.match(regex);\n          return m ? m[1] || m[0] : null;\n        }\n\n        if (label === \u0027Graphics Cards\u0027) {\n          const vramMem = joined.match(/(\\d+\\s*GB)\\s+(GDDR\\dX?)/i);\n          return [\n            { label: \u0027GPU Architecture\u0027, value: findMatch(/([A-Za-z0-9 ]+Architecture)/i) },\n            { label: \u0027VRAM\u0027, value: vramMem ? vramMem[1] : findMatch(/(\\d+\\s*GB)\\s*VRAM/i) },\n            { label: \u0027Memory Type\u0027, value: vramMem ? vramMem[2] : findMatch(/(GDDR\\dX?|HBM\\d)/i) },\n            { label: \u0027Memory Bus\u0027, value: findMatch(/(\\d+-Bit)/i) },\n            { label: \u0027Core Clock\u0027, value: findMatch(/Core[:\\s]+([0-9.]+\\s*[MG]Hz)/i) },\n            { label: \u0027Boost Clock\u0027, value: findMatch(/Boost[:\\s]+([0-9.]+\\s*[MG]Hz)/i) },\n            { label: \u0027TDP\u0027, value: findMatch(/(\\d+\\s*W)\\s*TDP/i) },\n            { label: \u0027Interface\u0027, value: findMatch(/(PCIe\\s*[0-9.]+\\s*x\\d+)/i) }\n          ];\n        }\n\n        if (label === \u0027Processors\u0027) {\n          return [\n            { label: \u0027Socket\u0027, value: findMatch(/(AM\\d|LGA\\s*\\d+)\\s*Socket/i) || findMatch(/Socket[:\\s]+([A-Za-z0-9]+)/i) },\n            { label: \u0027Cores\u0027, value: findMatch(/(\\d+\\s*Cores?)/i) },\n            { label: \u0027Threads\u0027, value: findMatch(/(\\d+\\s*Threads?)/i) },\n            { label: \u0027Base Clock\u0027, value: findMatch(/Base[:\\s]+([0-9.]+\\s*GHz)/i) },\n            { label: \u0027Boost Clock\u0027, value: findMatch(/([0-9.]+\\s*GHz)\\s*(?:Max\\s*)?Boost/i) },\n            { label: \u0027Cache\u0027, value: findMatch(/(\\d+\\s*MB[^|]*Cache)/i) },\n            { label: \u0027TDP\u0027, value: findMatch(/(\\d+\\s*W)\\s*TDP/i) }\n          ];\n        }\n\n        if (label === \u0027Motherboards\u0027) {\n          return [\n            { label: \u0027Socket\u0027, value: findMatch(/(AM\\d|LGA\\s*\\d+)/i) },\n            { label: \u0027Chipset\u0027, value: findMatch(/([A-Z]\\d{3}[A-Z]?)\\s*Chipset/i) },\n            { label: \u0027Form Factor\u0027, value: findMatch(/(E-ATX|ATX|Micro-ATX|Mini-ITX)/i) },\n            { label: \u0027RAM Type\u0027, value: findMatch(/(DDR\\d)/i) },\n            { label: \u0027RAM Slots\u0027, value: findMatch(/(\\d+\\s*(?:x\\s*)?DIMM)/i) },\n            { label: \u0027Maximum RAM Capacity\u0027, value: findMatch(/Max\\s*(\\d+\\s*GB)/i) },\n            { label: \u0027Expansion Slots\u0027, value: findMatch(/(PCIe[^|]+)/i) },\n            { label: \u0027Connectivity\u0027, value: findMatch(/(Wi-?Fi[^|]+|Ethernet[^|]+)/i) }\n          ];\n        }\n\n        if (label === \u0027RAM\u0027) {\n          return [\n            { label: \u0027Memory Type\u0027, value: findMatch(/(DDR\\d)/i) },\n            { label: \u0027Capacity\u0027, value: findMatch(/(\\d+\\s*GB)/i) },\n            { label: \u0027Speed\u0027, value: findMatch(/(\\d{4,5}\\s*MT\\/s|\\d{4,5}\\s*MHz)/i) },\n            { label: \u0027Latency\u0027, value: findMatch(/(CL\\d+)/i) },\n            { label: \u0027Number of Modules\u0027, value: findMatch(/(\\d+\\s*x\\s*\\d+\\s*GB)/i) },\n            { label: \u0027Voltage\u0027, value: findMatch(/(\\d+\\.\\d+\\s*V)/i) }\n          ];\n        }\n\n        // Dynamic rows for other categories in PRODUCTS (Storage, Cooling, Power Supplies, Keyboards, Mice, Monitors)\n        const baseRows = [\n          { label: \u0027Brand\u0027, value: product.brand || null },\n          { label: \u0027Category\u0027, value: product.categoryLabel || product.category || null },\n          { label: \u0027Model SKU\u0027, value: product.sku || null }\n        ];\n        specs.forEach(function (specItem, idx) {\n          baseRows.push({ label: \u0027Catalog Specification \u0027 + (idx + 1), value: specItem });\n        });\n        return baseRows;\n      }\n\n      function renderErrorState(info) {\n        const root = document.getElementById(\u0027pdp-root\u0027);\n        const breadcrumb = document.getElementById(\u0027pdp-breadcrumb\u0027);\n        if (breadcrumb) {\n          breadcrumb.innerHTML = \u0027\u003ca href=\"../index.html\"\u003eHome\u003c/a\u003e \u003cspan\u003e/\u003c/span\u003e \u003ca href=\"components.html\"\u003eComponents\u003c/a\u003e \u003cspan\u003e/\u003c/span\u003e \u003cspan class=\"pdp-breadcrumb-current\"\u003eProduct Not Found\u003c/span\u003e\u0027;\n        }\n\n        const reasonText = info.requestedId\n          ? \u0027No hardware product was found with ID \"\u0027 + esc(info.requestedId) + \u0027\" in our catalog.\u0027\n          : \u0027No product was selected via URL parameter or saved session history.\u0027;\n\n        const sampleLinks = catalog.slice(0, 4).map(function (p) {\n          return \u0027\u003ca href=\"product-detail.html?id=\u0027 + p.id + \u0027\" class=\"btn btn-outline btn-sm\"\u003e\u0027 + esc(p.name) + \u0027\u003c/a\u003e\u0027;\n        }).join(\u0027\u0027);\n\n        root.innerHTML = \u0027\u003cdiv class=\"pdp-error-card\"\u003e\u0027 +\n          \u0027\u003cdiv class=\"pdp-error-icon\"\u003e\u0027 +\n            \u0027\u003csvg width=\"30\" height=\"30\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"\u003e\u003ccircle cx=\"12\" cy=\"12\" r=\"10\"/\u003e\u003cline x1=\"12\" y1=\"8\" x2=\"12\" y2=\"12\"/\u003e\u003cline x1=\"12\" y1=\"16\" x2=\"12.01\" y2=\"16\"/\u003e\u003c/svg\u003e\u0027 +\n          \u0027\u003c/div\u003e\u0027 +\n          \u0027\u003ch1 style=\"font-size:1.75rem;margin-bottom:0.65rem;\"\u003eProduct Not Found\u003c/h1\u003e\u0027 +\n          \u0027\u003cp class=\"text-muted\"\u003e\u0027 + reasonText + \u0027\u003c/p\u003e\u0027 +\n          \u0027\u003cdiv class=\"pdp-error-actions\"\u003e\u0027 +\n            \u0027\u003ca href=\"components.html\" class=\"btn btn-primary\"\u003eReturn to Components Catalog\u003c/a\u003e\u0027 +\n            \u0027\u003ca href=\"../index.html\" class=\"btn btn-secondary\"\u003eGo to Homepage\u003c/a\u003e\u0027 +\n          \u0027\u003c/div\u003e\u0027 +\n          (sampleLinks ? \u0027\u003cdiv style=\"margin-top:2rem;padding-top:1.5rem;border-top:1px solid var(--border-light);\"\u003e\u003cp style=\"font-size:0.825rem;font-weight:600;margin-bottom:0.75rem;\"\u003eQuick Catalog Shortcuts:\u003c/p\u003e\u003cdiv style=\"display:flex;gap:0.5rem;flex-wrap:wrap;justify-content:center;\"\u003e\u0027 + sampleLinks + \u0027\u003c/div\u003e\u003c/div\u003e\u0027 : \u0027\u0027) +\n        \u0027\u003c/div\u003e\u0027;\n      }\n\n      function renderProductPage(product) {\n        const root = document.getElementById(\u0027pdp-root\u0027);\n        const breadcrumb = document.getElementById(\u0027pdp-breadcrumb\u0027);\n\n        document.title = product.name + \u0027 | TechVault\u0027;\n        const metaDesc = document.querySelector(\u0027meta[name=\"description\"]\u0027);\n        if (metaDesc \u0026\u0026 product.description) {\n          metaDesc.setAttribute(\u0027content\u0027, product.description);\n        }\n\n        if (breadcrumb) {\n          breadcrumb.innerHTML =\n            \u0027\u003ca href=\"../index.html\"\u003eHome\u003c/a\u003e\u0027 +\n            \u0027\u003cspan\u003e/\u003c/span\u003e\u0027 +\n            \u0027\u003ca href=\"components.html\"\u003eComponents\u003c/a\u003e\u0027 +\n            \u0027\u003cspan\u003e/\u003c/span\u003e\u0027 +\n            \u0027\u003ca href=\"components.html?category=\u0027 + encodeURIComponent(product.categoryLabel || \u0027all\u0027) + \u0027\"\u003e\u0027 + esc(product.categoryLabel || product.category) + \u0027\u003c/a\u003e\u0027 +\n            \u0027\u003cspan\u003e/\u003c/span\u003e\u0027 +\n            \u0027\u003cspan class=\"pdp-breadcrumb-current\"\u003e\u0027 + esc(product.name) + \u0027\u003c/span\u003e\u0027;\n        }\n\n        const galleryItems = Array.isArray(product.images) \u0026\u0026 product.images.length \u003e 0\n          ? product.images.map(function (src, idx) {\n              return { src: src, label: \u0027Image \u0027 + (idx + 1), zoomed: false };\n            })\n          : [\n              { src: product.image, label: \u0027Primary Catalog View\u0027, zoomed: false },\n              { src: product.image, label: \u0027Detail Zoom View\u0027, zoomed: true }\n            ];\n\n        const isWishlisted = readStoredIds(WISHLIST_KEY).indexOf(product.id) !== -1;\n        const maxQty = Math.max(1, Number(product.stockCount) || 10);\n        const hasDiscount = product.originalPrice \u0026\u0026 product.originalPrice \u003e product.price;\n        const savings = hasDiscount ? product.originalPrice - product.price : 0;\n\n        const specRows = buildCategorySpecRows(product);\n        const reviewsList = Array.isArray(product.reviews) \u0026\u0026 product.reviews.length \u003e 0 ? product.reviews : null;\n\n        const demoReviews = [\n          {\n            author: \u0027Hamza S. (Islamabad)\u0027,\n            rating: 5,\n            date: \u0027Demo Sample • Oct 2025\u0027,\n            title: \u0027Rock-solid thermals and authentic seal\u0027,\n            comment: \u0027Illustrative sample review for \u0027 + product.name + \u0027. Packaging arrived with distributor warranty hologram intact and clean acoustic performance under load.\u0027\n          },\n          {\n            author: \u0027Zainab K. (Lahore)\u0027,\n            rating: 5,\n            date: \u0027Demo Sample • Sep 2025\u0027,\n            title: \u0027Fast express delivery across Lahore\u0027,\n            comment: \u0027Illustrative sample review demonstrating verified buyer layout. Installation was straightforward and matches official catalog specifications.\u0027\n          },\n          {\n            author: \u0027Bilal M. (Karachi)\u0027,\n            rating: 4,\n            date: \u0027Demo Sample • Aug 2025\u0027,\n            title: \u0027Great hardware value in PKR\u0027,\n            comment: \u0027Illustrative sample review showing multi-star feedback formatting. Performs consistently during sustained gaming and workstation sessions.\u0027\n          }\n        ];\n\n        const relatedProducts = catalog\n          .filter(function (p) { return p.id !== product.id; })\n          .sort(function (a, b) {\n            const aSame = a.category === product.category ? 0 : 1;\n            const bSame = b.category === product.category ? 0 : 1;\n            return aSame - bSame;\n          })\n          .slice(0, 4);\n\n        const specsHighlightsHtml = (Array.isArray(product.specs) \u0026\u0026 product.specs.length)\n          ? \u0027\u003cdiv class=\"pdp-highlights-box\"\u003e\u0027 +\n              \u0027\u003cdiv class=\"pdp-highlights-title\"\u003eCatalog Key Highlights\u003c/div\u003e\u0027 +\n              \u0027\u003cdiv class=\"pdp-highlights-list\"\u003e\u0027 +\n                product.specs.map(function (sp) {\n                  return \u0027\u003cdiv class=\"pdp-highlight-item\"\u003e\u0027 +\n                    \u0027\u003csvg width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.5\"\u003e\u003cpolyline points=\"20 6 9 17 4 12\"/\u003e\u003c/svg\u003e\u0027 +\n                    \u0027\u003cspan\u003e\u0027 + esc(sp) + \u0027\u003c/span\u003e\u0027 +\n                  \u0027\u003c/div\u003e\u0027;\n                }).join(\u0027\u0027) +\n              \u0027\u003c/div\u003e\u0027 +\n            \u0027\u003c/div\u003e\u0027\n          : \u0027\u0027;\n\n        root.innerHTML =\n          \u0027\u003cdiv class=\"pdp-hero-grid\"\u003e\u0027 +\n            \u0027\u003c!-- Image Gallery --\u003e\u0027 +\n            \u0027\u003cdiv class=\"pdp-gallery\"\u003e\u0027 +\n              \u0027\u003cdiv class=\"pdp-main-image-box\"\u003e\u0027 +\n                (product.badge ? \u0027\u003cspan class=\"badge badge-\u0027 + esc(product.badgeType || \u0027sale\u0027) + \u0027 pdp-gallery-badge\"\u003e\u0027 + esc(product.badge) + \u0027\u003c/span\u003e\u0027 : \u0027\u0027) +\n                \u0027\u003cimg id=\"pdp-main-img\" src=\"\u0027 + esc(galleryItems[0].src) + \u0027\" alt=\"\u0027 + esc(product.name) + \u0027\" class=\"pdp-main-img\" onerror=\"this.onerror=null;this.src=\\\u0027\u0027 + FALLBACK_IMG + \u0027\\\u0027;\"\u003e\u0027 +\n                \u0027\u003cbutton type=\"button\" class=\"pdp-zoom-hint\" id=\"pdp-zoom-btn\" aria-label=\"Toggle image zoom\"\u003eClick to Zoom\u003c/button\u003e\u0027 +\n              \u0027\u003c/div\u003e\u0027 +\n              \u0027\u003cdiv class=\"pdp-thumbs-row\" id=\"pdp-thumbs-row\"\u003e\u0027 +\n                galleryItems.map(function (item, idx) {\n                  return \u0027\u003cbutton type=\"button\" class=\"pdp-thumb-btn \u0027 + (idx === 0 ? \u0027active\u0027 : \u0027\u0027) + (item.zoomed ? \u0027 thumb-zoom-preview\u0027 : \u0027\u0027) + \u0027\" data-thumb-idx=\"\u0027 + idx + \u0027\" aria-label=\"Show \u0027 + esc(item.label) + \u0027\"\u003e\u0027 +\n                    \u0027\u003cimg src=\"\u0027 + esc(item.src) + \u0027\" alt=\"\u0027 + esc(product.name) + \u0027 - \u0027 + esc(item.label) + \u0027\" onerror=\"this.onerror=null;this.src=\\\u0027\u0027 + FALLBACK_IMG + \u0027\\\u0027;\"\u003e\u0027 +\n                  \u0027\u003c/button\u003e\u0027;\n                }).join(\u0027\u0027) +\n                \u0027\u003cspan class=\"pdp-thumb-caption\" id=\"pdp-thumb-caption\"\u003e\u0027 + esc(galleryItems[0].label) + \u0027\u003c/span\u003e\u0027 +\n              \u0027\u003c/div\u003e\u0027 +\n            \u0027\u003c/div\u003e\u0027 +\n\n            \u0027\u003c!-- Product Info --\u003e\u0027 +\n            \u0027\u003cdiv class=\"pdp-info-col\"\u003e\u0027 +\n              \u0027\u003cdiv class=\"pdp-meta-tags\"\u003e\u0027 +\n                \u0027\u003cspan class=\"pdp-brand-pill\"\u003e\u0027 + esc(product.brand) + \u0027\u003c/span\u003e\u0027 +\n                \u0027\u003cspan class=\"pdp-category-pill\"\u003e\u0027 + esc(product.categoryLabel || product.category) + \u0027\u003c/span\u003e\u0027 +\n                (product.sku ? \u0027\u003cspan class=\"pdp-sku-text\"\u003eSKU: \u0027 + esc(product.sku) + \u0027\u003c/span\u003e\u0027 : \u0027\u0027) +\n              \u0027\u003c/div\u003e\u0027 +\n\n              \u0027\u003ch1 class=\"pdp-title\"\u003e\u0027 + esc(product.name) + \u0027\u003c/h1\u003e\u0027 +\n\n              \u0027\u003cdiv class=\"pdp-rating-bar\"\u003e\u0027 +\n                \u0027\u003cdiv class=\"stars-container\" aria-label=\"Rated \u0027 + product.rating + \u0027 out of 5\"\u003e\u0027 + renderStars(product.rating) + \u0027\u003c/div\u003e\u0027 +\n                \u0027\u003cspan class=\"pdp-rating-score\"\u003e\u0027 + Number(product.rating).toFixed(1) + \u0027 / 5.0\u003c/span\u003e\u0027 +\n                \u0027\u003ca href=\"#reviews-section\" class=\"pdp-reviews-link\"\u003e(\u0027 + (product.reviewsCount || 0) + \u0027 reviews)\u003c/a\u003e\u0027 +\n              \u0027\u003c/div\u003e\u0027 +\n\n              \u0027\u003cdiv class=\"pdp-price-card\"\u003e\u0027 +\n                \u0027\u003cdiv class=\"pdp-price-row\"\u003e\u0027 +\n                  \u0027\u003cspan class=\"pdp-price-current\"\u003e\u0027 + fmtPKR(product.price) + \u0027\u003c/span\u003e\u0027 +\n                  (hasDiscount ? \u0027\u003cspan class=\"pdp-price-orig\"\u003e\u0027 + fmtPKR(product.originalPrice) + \u0027\u003c/span\u003e\u0027 : \u0027\u0027) +\n                  (hasDiscount ? \u0027\u003cspan class=\"badge badge-sale\"\u003eSave \u0027 + fmtPKR(savings) + \u0027\u003c/span\u003e\u0027 : \u0027\u0027) +\n                \u0027\u003c/div\u003e\u0027 +\n                \u0027\u003cdiv class=\"pdp-availability-row\"\u003e\u0027 +\n                  \u0027\u003cspan class=\"badge \u0027 + (product.inStock ? \u0027badge-stock\u0027 : \u0027badge-sale\u0027) + \u0027\"\u003e\u0027 +\n                    (product.inStock ? \u0027In Stock\u0027 : \u0027Out of Stock\u0027) +\n                  \u0027\u003c/span\u003e\u0027 +\n                  (product.inStock \u0026\u0026 product.stockCount ? \u0027\u003cspan class=\"text-muted\"\u003e\u0027 + product.stockCount + \u0027 units ready for express dispatch\u003c/span\u003e\u0027 : \u0027\u0027) +\n                \u0027\u003c/div\u003e\u0027 +\n              \u0027\u003c/div\u003e\u0027 +\n\n              \u0027\u003cp class=\"pdp-description\"\u003e\u0027 + esc(product.description || \u0027No additional description available in catalog.\u0027) + \u0027\u003c/p\u003e\u0027 +\n\n              specsHighlightsHtml +\n\n              \u0027\u003cdiv class=\"pdp-actions-box\"\u003e\u0027 +\n                \u0027\u003cdiv class=\"pdp-primary-actions\"\u003e\u0027 +\n                  \u0027\u003cdiv class=\"pdp-qty-control\" aria-label=\"Quantity selector\"\u003e\u0027 +\n                    \u0027\u003cbutton type=\"button\" class=\"pdp-qty-btn\" id=\"pdp-qty-dec\" aria-label=\"Decrease quantity\"\u003e-\u003c/button\u003e\u0027 +\n                    \u0027\u003cspan class=\"pdp-qty-val\" id=\"pdp-qty-val\"\u003e1\u003c/span\u003e\u0027 +\n                    \u0027\u003cbutton type=\"button\" class=\"pdp-qty-btn\" id=\"pdp-qty-inc\" aria-label=\"Increase quantity\"\u003e+\u003c/button\u003e\u0027 +\n                  \u0027\u003c/div\u003e\u0027 +\n                  \u0027\u003cbutton type=\"button\" class=\"btn btn-primary btn-lg pdp-add-cart-btn\" id=\"pdp-add-cart-btn\" \u0027 + (!product.inStock ? \u0027disabled\u0027 : \u0027\u0027) + \u0027\u003e\u0027 +\n                    \u0027\u003csvg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.5\"\u003e\u003cpath d=\"M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z\"/\u003e\u003cpath d=\"M3 6h18\"/\u003e\u003cpath d=\"M16 10a4 4 0 0 1-8 0\"/\u003e\u003c/svg\u003e\u0027 +\n                    (product.inStock ? \u0027Add to Cart\u0027 : \u0027Currently Unavailable\u0027) +\n                  \u0027\u003c/button\u003e\u0027 +\n                \u0027\u003c/div\u003e\u0027 +\n\n                \u0027\u003cdiv class=\"pdp-secondary-actions\"\u003e\u0027 +\n                  \u0027\u003cbutton type=\"button\" class=\"btn btn-outline btn-sm pdp-wishlist-btn \u0027 + (isWishlisted ? \u0027is-wishlisted\u0027 : \u0027\u0027) + \u0027\" id=\"pdp-wishlist-btn\"\u003e\u0027 +\n                    \u0027\u003csvg width=\"15\" height=\"15\" viewBox=\"0 0 24 24\" fill=\"\u0027 + (isWishlisted ? \u0027currentColor\u0027 : \u0027none\u0027) + \u0027\" stroke=\"currentColor\" stroke-width=\"2\"\u003e\u003cpath d=\"M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z\"/\u003e\u003c/svg\u003e\u0027 +\n                    \u0027\u003cspan id=\"pdp-wishlist-label\"\u003e\u0027 + (isWishlisted ? \u0027Saved in Wishlist\u0027 : \u0027Add to Wishlist\u0027) + \u0027\u003c/span\u003e\u0027 +\n                  \u0027\u003c/button\u003e\u0027 +\n                  \u0027\u003ca href=\"compare.html?add=\u0027 + product.id + \u0027\" class=\"btn btn-secondary btn-sm\" id=\"pdp-compare-link\"\u003e\u0027 +\n                    \u0027Compare Specifications\u0027 +\n                  \u0027\u003c/a\u003e\u0027 +\n                  \u0027\u003ca href=\"components.html\" class=\"btn btn-secondary btn-sm\"\u003eBrowse All Components\u003c/a\u003e\u0027 +\n                \u0027\u003c/div\u003e\u0027 +\n              \u0027\u003c/div\u003e\u0027 +\n            \u0027\u003c/div\u003e\u0027 +\n          \u0027\u003c/div\u003e\u0027 +\n\n          \u0027\u003c!-- Technical Specification Sheet --\u003e\u0027 +\n          \u0027\u003csection class=\"pdp-block-card\" aria-labelledby=\"specs-heading\"\u003e\u0027 +\n            \u0027\u003cdiv class=\"pdp-block-header\"\u003e\u0027 +\n              \u0027\u003cdiv\u003e\u0027 +\n                \u0027\u003cspan class=\"section-tag\" style=\"margin-bottom:0.4rem;\"\u003eCategory Specification Sheet\u003c/span\u003e\u0027 +\n                \u0027\u003ch2 id=\"specs-heading\"\u003e\u0027 + esc(product.categoryLabel || product.category) + \u0027 Technical Specifications\u003c/h2\u003e\u0027 +\n              \u0027\u003c/div\u003e\u0027 +\n              \u0027\u003cspan class=\"text-muted\" style=\"font-size:0.825rem;\"\u003eVerified strictly against TechVault catalog fields\u003c/span\u003e\u0027 +\n            \u0027\u003c/div\u003e\u0027 +\n            \u0027\u003cdiv class=\"specs-table-wrap\"\u003e\u0027 +\n              \u0027\u003ctable class=\"specs-table\"\u003e\u0027 +\n                \u0027\u003ctbody\u003e\u0027 +\n                  specRows.map(function (row) {\n                    const valHtml = row.value\n                      ? esc(row.value)\n                      : \u0027\u003cspan class=\"spec-unavailable\"\u003eNot specified in catalog\u003c/span\u003e\u0027;\n                    return \u0027\u003ctr\u003e\u003cth scope=\"row\"\u003e\u0027 + esc(row.label) + \u0027\u003c/th\u003e\u003ctd\u003e\u0027 + valHtml + \u0027\u003c/td\u003e\u003c/tr\u003e\u0027;\n                  }).join(\u0027\u0027) +\n                \u0027\u003c/tbody\u003e\u0027 +\n              \u0027\u003c/table\u003e\u0027 +\n            \u0027\u003c/div\u003e\u0027 +\n          \u0027\u003c/section\u003e\u0027 +\n\n          \u0027\u003c!-- Customer Reviews --\u003e\u0027 +\n          \u0027\u003csection class=\"pdp-block-card\" id=\"reviews-section\" aria-labelledby=\"reviews-heading\"\u003e\u0027 +\n            \u0027\u003cdiv class=\"pdp-block-header\"\u003e\u0027 +\n              \u0027\u003cdiv\u003e\u0027 +\n                \u0027\u003cspan class=\"section-tag\" style=\"margin-bottom:0.4rem;\"\u003eCustomer Feedback\u003c/span\u003e\u0027 +\n                \u0027\u003ch2 id=\"reviews-heading\"\u003eCustomer Reviews \u0026amp; Ratings\u003c/h2\u003e\u0027 +\n              \u0027\u003c/div\u003e\u0027 +\n              \u0027\u003cspan class=\"badge badge-new\"\u003e\u0027 + (reviewsList ? \u0027Catalog Reviews\u0027 : \u0027Demo Preview Reviews\u0027) + \u0027\u003c/span\u003e\u0027 +\n            \u0027\u003c/div\u003e\u0027 +\n\n            \u0027\u003cdiv class=\"reviews-summary-grid\"\u003e\u0027 +\n              \u0027\u003cdiv class=\"reviews-avg-box\"\u003e\u0027 +\n                \u0027\u003cdiv class=\"reviews-big-score\"\u003e\u0027 + Number(product.rating).toFixed(1) + \u0027\u003c/div\u003e\u0027 +\n                \u0027\u003cdiv class=\"stars-container\" style=\"font-size:1.1rem;\"\u003e\u0027 + renderStars(product.rating) + \u0027\u003c/div\u003e\u0027 +\n                \u0027\u003cdiv style=\"font-size:0.875rem;color:var(--text-secondary);\"\u003eBased on \u003cstrong\u003e\u0027 + (product.reviewsCount || 0) + \u0027\u003c/strong\u003e catalog reviews\u003c/div\u003e\u0027 +\n              \u0027\u003c/div\u003e\u0027 +\n              \u0027\u003cdiv style=\"display:flex;flex-direction:column;justify-content:center;gap:0.5rem;\"\u003e\u0027 +\n                \u0027\u003ch3 style=\"font-size:1rem;\"\u003eRating Summary\u003c/h3\u003e\u0027 +\n                \u0027\u003cp style=\"font-size:0.875rem;color:var(--text-muted);\"\u003e\u0027 +\n                  \u0027Catalog records store the verified aggregate rating (\u0027 + Number(product.rating).toFixed(1) + \u0027 / 5.0) across \u0027 + (product.reviewsCount || 0) + \u0027 total reviews. Individual star-level distribution counts are not provided in the current product object.\u0027 +\n                \u0027\u003c/p\u003e\u0027 +\n              \u0027\u003c/div\u003e\u0027 +\n            \u0027\u003c/div\u003e\u0027 +\n\n            (!reviewsList\n              ? \u0027\u003cdiv class=\"demo-notice-banner\"\u003e\u0027 +\n                  \u0027\u003cstrong\u003eDemo Content Notice:\u003c/strong\u003e No individual written review entries exist for this SKU in \u003ccode\u003edata.js\u003c/code\u003e. The cards below are clearly labeled illustrative demo reviews.\u0027 +\n                \u0027\u003c/div\u003e\u0027\n              : \u0027\u0027) +\n\n            \u0027\u003cdiv class=\"pdp-reviews-list\"\u003e\u0027 +\n              (reviewsList || demoReviews).map(function (rev) {\n                return \u0027\u003carticle class=\"pdp-review-card\"\u003e\u0027 +\n                  \u0027\u003cdiv class=\"pdp-review-top\"\u003e\u0027 +\n                    \u0027\u003cdiv class=\"stars-container\"\u003e\u0027 + renderStars(rev.rating) + \u0027\u003c/div\u003e\u0027 +\n                    (!reviewsList ? \u0027\u003cspan class=\"demo-tag\"\u003eDemo Content\u003c/span\u003e\u0027 : \u0027\u0027) +\n                  \u0027\u003c/div\u003e\u0027 +\n                  \u0027\u003ch3 class=\"pdp-review-title\"\u003e\u0027 + esc(rev.title) + \u0027\u003c/h3\u003e\u0027 +\n                  \u0027\u003cp class=\"pdp-review-comment\"\u003e\u0027 + esc(rev.comment) + \u0027\u003c/p\u003e\u0027 +\n                  \u0027\u003cdiv class=\"pdp-review-footer\"\u003e\u0027 +\n                    \u0027\u003cstrong\u003e\u0027 + esc(rev.author) + \u0027\u003c/strong\u003e\u0027 +\n                    \u0027\u003cspan\u003e\u0027 + esc(rev.date) + \u0027\u003c/span\u003e\u0027 +\n                  \u0027\u003c/div\u003e\u0027 +\n                \u0027\u003c/article\u003e\u0027;\n              }).join(\u0027\u0027) +\n            \u0027\u003c/div\u003e\u0027 +\n          \u0027\u003c/section\u003e\u0027 +\n\n          \u0027\u003c!-- Related Products --\u003e\u0027 +\n          \u0027\u003csection aria-labelledby=\"related-heading\"\u003e\u0027 +\n            \u0027\u003cdiv class=\"pdp-block-header\" style=\"border-bottom:none;margin-bottom:1.25rem;padding-bottom:0;\"\u003e\u0027 +\n              \u0027\u003cdiv\u003e\u0027 +\n                \u0027\u003cspan class=\"section-tag\" style=\"margin-bottom:0.35rem;\"\u003eExplore More Hardware\u003c/span\u003e\u0027 +\n                \u0027\u003ch2 id=\"related-heading\"\u003eRelated Products from Catalog\u003c/h2\u003e\u0027 +\n              \u0027\u003c/div\u003e\u0027 +\n              \u0027\u003ca href=\"components.html\" class=\"btn btn-outline btn-sm\"\u003eView All Components\u003c/a\u003e\u0027 +\n            \u0027\u003c/div\u003e\u0027 +\n            \u0027\u003cdiv class=\"related-grid\"\u003e\u0027 +\n              relatedProducts.map(function (rel) {\n                return \u0027\u003carticle class=\"product-card card-hover\"\u003e\u0027 +\n                  \u0027\u003cdiv class=\"product-thumb-wrapper\"\u003e\u0027 +\n                    (rel.badge ? \u0027\u003cspan class=\"badge badge-\u0027 + esc(rel.badgeType || \u0027sale\u0027) + \u0027 product-badge-tag\"\u003e\u0027 + esc(rel.badge) + \u0027\u003c/span\u003e\u0027 : \u0027\u0027) +\n                    \u0027\u003ca href=\"product-detail.html?id=\u0027 + rel.id + \u0027\" class=\"related-nav-link\" data-related-id=\"\u0027 + rel.id + \u0027\" style=\"width:100%;height:100%;display:block;\"\u003e\u0027 +\n                      \u0027\u003cimg src=\"\u0027 + esc(rel.image) + \u0027\" alt=\"\u0027 + esc(rel.name) + \u0027\" class=\"product-img\" loading=\"lazy\" onerror=\"this.onerror=null;this.src=\\\u0027\u0027 + FALLBACK_IMG + \u0027\\\u0027;\"\u003e\u0027 +\n                    \u0027\u003c/a\u003e\u0027 +\n                  \u0027\u003c/div\u003e\u0027 +\n                  \u0027\u003cdiv class=\"product-body\"\u003e\u0027 +\n                    \u0027\u003cspan class=\"product-brand\"\u003e\u0027 + esc(rel.brand) + \u0027\u003c/span\u003e\u0027 +\n                    \u0027\u003ca href=\"product-detail.html?id=\u0027 + rel.id + \u0027\" class=\"related-nav-link\" data-related-id=\"\u0027 + rel.id + \u0027\"\u003e\u0027 +\n                      \u0027\u003ch3 class=\"product-title\"\u003e\u0027 + esc(rel.name) + \u0027\u003c/h3\u003e\u0027 +\n                    \u0027\u003c/a\u003e\u0027 +\n                    \u0027\u003cdiv class=\"product-card-footer\"\u003e\u0027 +\n                      \u0027\u003cdiv class=\"product-price-box\"\u003e\u0027 +\n                        \u0027\u003cspan class=\"product-price-current\"\u003e\u0027 + fmtPKR(rel.price) + \u0027\u003c/span\u003e\u0027 +\n                      \u0027\u003c/div\u003e\u0027 +\n                      \u0027\u003cbutton type=\"button\" class=\"btn btn-primary btn-sm\" data-rel-add-id=\"\u0027 + rel.id + \u0027\"\u003eAdd\u003c/button\u003e\u0027 +\n                    \u0027\u003c/div\u003e\u0027 +\n                  \u0027\u003c/div\u003e\u0027 +\n                \u0027\u003c/article\u003e\u0027;\n              }).join(\u0027\u0027) +\n            \u0027\u003c/div\u003e\u0027 +\n          \u0027\u003c/section\u003e\u0027;\n\n        // Interactive Gallery Listeners\n        const mainImg = document.getElementById(\u0027pdp-main-img\u0027);\n        const zoomBtn = document.getElementById(\u0027pdp-zoom-btn\u0027);\n        const thumbBtns = document.querySelectorAll(\u0027.pdp-thumb-btn\u0027);\n        const thumbCaption = document.getElementById(\u0027pdp-thumb-caption\u0027);\n\n        function setGalleryIndex(idx) {\n          const item = galleryItems[idx];\n          if (!item || !mainImg) return;\n          mainImg.src = item.src;\n          mainImg.classList.toggle(\u0027is-zoomed\u0027, Boolean(item.zoomed));\n          if (zoomBtn) {\n            zoomBtn.textContent = item.zoomed ? \u0027Reset Zoom\u0027 : \u0027Click to Zoom\u0027;\n          }\n          if (thumbCaption) {\n            thumbCaption.textContent = item.label;\n          }\n          thumbBtns.forEach(function (b, bIdx) {\n            b.classList.toggle(\u0027active\u0027, bIdx === idx);\n          });\n        }\n\n        thumbBtns.forEach(function (btn) {\n          btn.addEventListener(\u0027click\u0027, function () {\n            const idx = Number(btn.getAttribute(\u0027data-thumb-idx\u0027));\n            setGalleryIndex(idx);\n          });\n        });\n\n        function toggleMainZoom() {\n          if (!mainImg) return;\n          const zoomed = mainImg.classList.toggle(\u0027is-zoomed\u0027);\n          if (zoomBtn) zoomBtn.textContent = zoomed ? \u0027Reset Zoom\u0027 : \u0027Click to Zoom\u0027;\n        }\n\n        if (mainImg) mainImg.addEventListener(\u0027click\u0027, toggleMainZoom);\n        if (zoomBtn) zoomBtn.addEventListener(\u0027click\u0027, toggleMainZoom);\n\n        // Quantity \u0026 Add to Cart\n        let qty = 1;\n        const qtyValEl = document.getElementById(\u0027pdp-qty-val\u0027);\n        const qtyDecBtn = document.getElementById(\u0027pdp-qty-dec\u0027);\n        const qtyIncBtn = document.getElementById(\u0027pdp-qty-inc\u0027);\n        const addCartBtn = document.getElementById(\u0027pdp-add-cart-btn\u0027);\n\n        if (qtyDecBtn) {\n          qtyDecBtn.addEventListener(\u0027click\u0027, function () {\n            qty = Math.max(1, qty - 1);\n            if (qtyValEl) qtyValEl.textContent = String(qty);\n          });\n        }\n\n        if (qtyIncBtn) {\n          qtyIncBtn.addEventListener(\u0027click\u0027, function () {\n            qty = Math.min(maxQty, qty + 1);\n            if (qtyValEl) qtyValEl.textContent = String(qty);\n          });\n        }\n\n        if (addCartBtn) {\n          addCartBtn.addEventListener(\u0027click\u0027, function () {\n            if (typeof window.addToCart === \u0027function\u0027) {\n              window.addToCart(product.id, qty);\n            }\n          });\n        }\n\n        // Wishlist\n        const wishlistBtn = document.getElementById(\u0027pdp-wishlist-btn\u0027);\n        if (wishlistBtn) {\n          wishlistBtn.addEventListener(\u0027click\u0027, function () {\n            const nowSaved = handleWishlist(product);\n            wishlistBtn.classList.toggle(\u0027is-wishlisted\u0027, nowSaved);\n            const svg = wishlistBtn.querySelector(\u0027svg\u0027);\n            if (svg) svg.setAttribute(\u0027fill\u0027, nowSaved ? \u0027currentColor\u0027 : \u0027none\u0027);\n            const lbl = document.getElementById(\u0027pdp-wishlist-label\u0027);\n            if (lbl) lbl.textContent = nowSaved ? \u0027Saved in Wishlist\u0027 : \u0027Add to Wishlist\u0027;\n          });\n        }\n\n        // Related Products Add \u0026 Nav\n        root.querySelectorAll(\u0027[data-rel-add-id]\u0027).forEach(function (btn) {\n          btn.addEventListener(\u0027click\u0027, function () {\n            const pid = Number(btn.getAttribute(\u0027data-rel-add-id\u0027));\n            if (typeof window.addToCart === \u0027function\u0027) {\n              window.addToCart(pid, 1);\n            }\n          });\n        });\n\n        root.querySelectorAll(\u0027.related-nav-link\u0027).forEach(function (link) {\n          link.addEventListener(\u0027click\u0027, function () {\n            const pid = link.getAttribute(\u0027data-related-id\u0027);\n            if (pid) {\n              try {\n                localStorage.setItem(SELECTED_PRODUCT_KEY, String(pid));\n              } catch (e) {\n                /* ignore storage errors */\n              }\n            }\n          });\n        });\n      }\n\n      document.addEventListener(\u0027DOMContentLoaded\u0027, function () {\n        const resolved = resolveSelectedProduct();\n        if (!resolved.product) {\n          renderErrorState(resolved);\n          return;\n        }\n        renderProductPage(resolved.product);\n      });\n    })();\n  \u003c/script\u003e\n\u003c/body\u003e\n\u003c/html\u003e\n","Overwrite":true,"Path":"C:\\Users\\Nadeem Iqbal\\Downloads\\TechVault-Website\\TechVault-Website\\pages\\product-detail.html"}`

<details><summary>Step 38 (GENERIC) Details</summary>

``````
Created At: 2026-11-30T16:13:40+05:00
Completed At: 2026-11-30T16:14:35+05:00
Created At: 2026-11-30T16:13:40+05:00
Completed At: 2026-11-30T16:14:35+05:00
OK
``````
</details>

<details><summary>Step 39 (GENERIC) Details</summary>

``````
Created At: 2026-11-30T16:14:34+05:00
Completed At: 2026-11-30T16:14:45+05:00
Created At: 2026-11-30T16:14:34+05:00
Completed At: 2026-11-30T16:14:45+05:00
Created file.
``````
</details>

<details><summary>System Notification [Step 40 | 2026-11-30T11:14:45Z]</summary>

``````
The following is a <SYSTEM_MESSAGE> not actually sent by the user. It is provided by the system as important information to pay attention to.

<SYSTEM_MESSAGE>
[Message] timestamp=2026-11-30T11:13:26Z sender=23021385-6932-45fb-9501-dfdc9a1527d7/task-32 priority=MESSAGE_PRIORITY_LOW content=Task id "23021385-6932-45fb-9501-dfdc9a1527d7/task-32" was canceled with result:
Tool execution was canceled
Log: file:///C:/Users/Nadeem%20Iqbal/.gemini/antigravity-cli/brain/23021385-6932-45fb-9501-dfdc9a1527d7/.system_generated/tasks/task-32.log
</SYSTEM_MESSAGE>
``````
</details>

### Assistant Turn [Step 41 | 2026-11-30T11:14:45Z]

**Tool Calls:**
- `write_file`: `{"Content":"param(\n  [string]$RootDir = \"C:\\Users\\Nadeem Iqbal\\Downloads\\TechVault-Website\\TechVault-Website\"\n)\n\n$ErrorActionPreference = \"Stop\"\n\n$tcpListener = [System.Net.Sockets.TcpListener]::new([System.Net.IPAddress]::Loopback, 0)\n$tcpListener.Start()\n$port = $tcpListener.LocalEndpoint.Port\n$tcpListener.Stop()\n\n# Run HttpListener in a runspace on a separate thread\n$rs = [runspacefactory]::CreateRunspace()\n$rs.Open()\n$ps = [powershell]::Create()\n$ps.Runspace = $rs\n$null = $ps.AddScript({\n  param($root, $p)\n  $listener = [System.Net.HttpListener]::new()\n  $listener.Prefixes.Add(\"http://127.0.0.1:$p/\")\n  $listener.Start()\n  $mime = @{ \".html\"=\"text/html; charset=utf-8\"; \".css\"=\"text/css; charset=utf-8\"; \".js\"=\"application/javascript; charset=utf-8\"; \".png\"=\"image/png\"; \".jpg\"=\"image/jpeg\"; \".svg\"=\"image/svg+xml\" }\n  try {\n    while ($listener.IsListening) {\n      $ctx = $listener.GetContext()\n      $rel = $ctx.Request.Url.AbsolutePath.TrimStart(\u0027/\u0027)\n      if ([string]::IsNullOrEmpty($rel)) { $rel = \"index.html\" }\n      $full = [System.IO.Path]::GetFullPath((Join-Path $root $rel))\n      if ($full.StartsWith($root) -and (Test-Path $full -PathType Leaf)) {\n        $ext = [System.IO.Path]::GetExtension($full).ToLowerInvariant()\n        $ctx.Response.ContentType = if ($mime.ContainsKey($ext)) { $mime[$ext] } else { \"application/octet-stream\" }\n        $bytes = [System.IO.File]::ReadAllBytes($full)\n        $ctx.Response.ContentLength64 = $bytes.Length\n        $ctx.Response.OutputStream.Write($bytes, 0, $bytes.Length)\n      } else {\n        $ctx.Response.StatusCode = 404\n      }\n      $ctx.Response.Close()\n    }\n  } catch {}\n}).AddArgument($RootDir).AddArgument($port)\n$handle = $ps.BeginInvoke()\n\nStart-Sleep -Milliseconds 300\n\n$cdpTcp = [System.Net.Sockets.TcpListener]::new([System.Net.IPAddress]::Loopback, 0)\n$cdpTcp.Start()\n$cdpPort = $cdpTcp.LocalEndpoint.Port\n$cdpTcp.Stop()\n\n$userDataDir = Join-Path $env:TEMP (\"tv_chrome_\" + [guid]::NewGuid().ToString(\"N\"))\nNew-Item -ItemType Directory -Path $userDataDir -Force | Out-Null\n\n$chromePath = \"C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe\"\n$proc = Start-Process -FilePath $chromePath -ArgumentList @(\n  \"--headless=new\", \"--disable-gpu\", \"--no-first-run\",\n  \"--remote-debugging-port=$cdpPort\",\n  \"--user-data-dir=$userDataDir\",\n  \"--window-size=1440,900\",\n  \"http://127.0.0.1:$port/pages/product-detail.html?id=1\"\n) -PassThru\n\nStart-Sleep -Seconds 2\n\ntry {\n  $targets = Invoke-RestMethod -Uri \"http://127.0.0.1:$cdpPort/json\"\n  $pageTarget = $targets | Where-Object { $_.type -eq \"page\" } | Select-Object -First 1\n  $ws = [System.Net.WebSockets.ClientWebSocket]::new()\n  $ct = [System.Threading.CancellationToken]::None\n  $ws.ConnectAsync([Uri]$pageTarget.webSocketDebuggerUrl, $ct).GetAwaiter().GetResult()\n\n  $script:msgId = 0\n  function Send-CDP($method, $params = @{}) {\n    $script:msgId++\n    $id = $script:msgId\n    $payload = @{ id = $id; method = $method; params = $params } | ConvertTo-Json -Depth 10 -Compress\n    $bytes = [System.Text.Encoding]::UTF8.GetBytes($payload)\n    $ws.SendAsync([System.ArraySegment[byte]]::new($bytes), [System.Net.WebSockets.WebSocketMessageType]::Text, $true, $ct).GetAwaiter().GetResult()\n    $buf = New-Object byte[] 65536\n    while ($true) {\n      $ms = New-Object System.IO.MemoryStream\n      do {\n        $res = $ws.ReceiveAsync([System.ArraySegment[byte]]::new($buf), $ct).GetAwaiter().GetResult()\n        $ms.Write($buf, 0, $res.Count)\n      } while (-not $res.EndOfMessage)\n      $obj = [System.Text.Encoding]::UTF8.GetString($ms.ToArray()) | ConvertFrom-Json\n      if ($obj.id -eq $id) { return $obj }\n    }\n  }\n  function Eval-JS($expr) {\n    $res = Send-CDP \"Runtime.evaluate\" @{ expression = $expr; returnByValue = $true; awaitPromise = $true }\n    if ($res.result.exceptionDetails) { throw (\"JS Exception: \" + ($res.result.exceptionDetails | ConvertTo-Json -Depth 5)) }\n    return $res.result.result.value\n  }\n  function Nav-And-Wait($url) {\n    $null = Send-CDP \"Page.navigate\" @{ url = $url }\n    Start-Sleep -Milliseconds 1200\n  }\n\n  $null = Send-CDP \"Runtime.enable\"\n  $null = Send-CDP \"Page.enable\"\n  Start-Sleep -Milliseconds 800\n\n  $test1 = Eval-JS @\u0027\n(function(){\n  const specRows = Array.from(document.querySelectorAll(\u0027.specs-table tr\u0027)).map(tr =\u003e tr.querySelector(\u0027th\u0027).textContent + \u0027: \u0027 + tr.querySelector(\u0027td\u0027).textContent);\n  // Test gallery thumbnail click \u0026 zoom\n  const thumbs = document.querySelectorAll(\u0027.pdp-thumb-btn\u0027);\n  if (thumbs.length \u003e 1) thumbs[1].click();\n  const isZoomedAfterThumb = document.getElementById(\u0027pdp-main-img\u0027).classList.contains(\u0027is-zoomed\u0027);\n  thumbs[0].click();\n\n  // Test qty + add to cart + wishlist\n  document.getElementById(\u0027pdp-qty-inc\u0027).click();\n  document.getElementById(\u0027pdp-add-cart-btn\u0027).click();\n  document.getElementById(\u0027pdp-wishlist-btn\u0027).click();\n\n  return JSON.stringify({\n    title: document.title,\n    h1: document.querySelector(\u0027.pdp-title\u0027).textContent,\n    price: document.querySelector(\u0027.pdp-price-current\u0027).textContent,\n    specCount: specRows.length,\n    specsSample: specRows.slice(0, 4),\n    thumbCount: thumbs.length,\n    isZoomedAfterThumb,\n    demoReviewsCount: document.querySelectorAll(\u0027.pdp-review-card\u0027).length,\n    relatedCount: document.querySelectorAll(\u0027.related-grid .product-card\u0027).length,\n    cartBadge: document.querySelector(\u0027.cart-count-badge\u0027).textContent.trim(),\n    wishlistSaved: JSON.parse(localStorage.getItem(\u0027techvault_wishlist_v1\u0027) || \u0027[]\u0027),\n    storedSelectedId: localStorage.getItem(\u0027techvault_selected_product_id\u0027)\n  }, null, 2);\n})()\n\u0027@\n  Write-Output \"=== PDP ?id=1 ===\"\n  Write-Output $test1\n\n  # Check localStorage fallback (no ?id=)\n  Nav-And-Wait \"http://127.0.0.1:$port/pages/product-detail.html\"\n  $testFallback = Eval-JS \"JSON.stringify({ h1: document.querySelector(\u0027.pdp-title\u0027)?.textContent, title: document.title })\"\n  Write-Output \"=== PDP localStorage fallback (no ?id) ===\"\n  Write-Output $testFallback\n\n  # Check CPU ?id=2 specs\n  Nav-And-Wait \"http://127.0.0.1:$port/pages/product-detail.html?id=2\"\n  $testCpu = Eval-JS \"JSON.stringify({ h1: document.querySelector(\u0027.pdp-title\u0027).textContent, specs: Array.from(document.querySelectorAll(\u0027.specs-table tr\u0027)).map(tr =\u003e tr.querySelector(\u0027th\u0027).textContent + \u0027: \u0027 + tr.querySelector(\u0027td\u0027).textContent) })\"\n  Write-Output \"=== PDP ?id=2 (CPU) ===\"\n  Write-Output $testCpu\n\n  # Check invalid ID ?id=999\n  Nav-And-Wait \"http://127.0.0.1:$port/pages/product-detail.html?id=999\"\n  $testInvalid = Eval-JS \"JSON.stringify({ hasErrorCard: !!document.querySelector(\u0027.pdp-error-card\u0027), errHeading: document.querySelector(\u0027.pdp-error-card h1\u0027)?.textContent, backHref: document.querySelector(\u0027.pdp-error-card a.btn-primary\u0027)?.getAttribute(\u0027href\u0027) })\"\n  Write-Output \"=== PDP ?id=999 (Invalid) ===\"\n  Write-Output $testInvalid\n\n  # Responsive check on ?id=1\n  Nav-And-Wait \"http://127.0.0.1:$port/pages/product-detail.html?id=1\"\n  foreach ($vp in @(@(1440,900), @(1024,768), @(768,1024), @(390,844), @(320,640))) {\n    $null = Send-CDP \"Emulation.setDeviceMetricsOverride\" @{ width = $vp[0]; height = $vp[1]; deviceScaleFactor = 1; mobile = ($vp[0] -le 768) }\n    Start-Sleep -Milliseconds 120\n    $ov = Eval-JS \"JSON.stringify({ w: window.innerWidth, docScrollW: document.documentElement.scrollWidth, overflowX: document.documentElement.scrollWidth \u003e window.innerWidth + 1 })\"\n    Write-Output \"VP $($vp[0])x$($vp[1]): $ov\"\n  }\n\n  $ws.Dispose()\n} finally {\n  if ($proc -and -not $proc.HasExited) { Stop-Process -Id $proc.Id -Force -ErrorAction SilentlyContinue }\n  $ps.Dispose()\n  $rs.Close()\n  $rs.Dispose()\n}\n","Path":"C:\\Users\\Nadeem Iqbal\\.gemini\\antigravity-cli\\brain\\23021385-6932-45fb-9501-dfdc9a1527d7\\scratch\\verify_pdp.ps1"}`

<details><summary>Step 42 (GENERIC) Details</summary>

``````
Created At: 2026-11-30T16:15:00+05:00
Completed At: 2026-11-30T16:15:01+05:00
Created At: 2026-11-30T16:15:00+05:00
Completed At: 2026-11-30T16:15:01+05:00
Created file.
``````
</details>

### Assistant Turn [Step 43 | 2026-11-30T11:15:01Z]

**Tool Calls:**
- `run_command`: `{"CommandLine":"powershell -NoProfile -ExecutionPolicy Bypass -File \"C:\\Users\\Nadeem Iqbal\\.gemini\\antigravity-cli\\brain\\23021385-6932-45fb-9501-dfdc9a1527d7\\scratch\\verify_pdp.ps1\"","WaitMsBeforeAsync":10000,"toolSummary":"Verify product-detail.html in headless Chrome"}`

<details><summary>Step 44 (GENERIC) Details</summary>

``````
Created At: 2026-11-30T16:15:10+05:00
Tool is running as a background task with task id: 23021385-6932-45fb-9501-dfdc9a1527d7/task-44
Task Description: powershell -NoProfile -ExecutionPolicy Bypass -File "C:\Users\Nadeem Iqbal\.gemini\antigravity-cli\brain\23021385-6932-45fb-9501-dfdc9a1527d7\scratch\verify_pdp.ps1"
Task logs are available at: file:///C:/Users/Nadeem%20Iqbal/.gemini/antigravity-cli/brain/23021385-6932-45fb-9501-dfdc9a1527d7/.system_generated/tasks/task-44.log
Log output:
<truncated 7 lines>
pecCount": 8,
  "specsSample": [
    "GPU Architecture: Not specified in catalog",
    "VRAM: 16GB",
    "Memory Type: GDDR6X",
    "Memory Bus: Not specified in catalog"
  ],
  "thumbCount": 2,
  "isZoomedAfterThumb": true,
  "demoReviewsCount": 3,
  "relatedCount": 4,
  "cartBadge": "2",
  "wishlistSaved": [
    1
  ],
  "storedSelectedId": "1"
}
=== PDP localStorage fallback (no ?id) ===
{"h1":"NVIDIA GeForce RTX 4080 Super 16GB OC Edition","title":"NVIDIA GeForce RTX 4080 Super 16GB OC Edition | TechVault"}
=== PDP ?id=2 (CPU) ===
{"h1":"AMD Ryzen 7 7800X3D Desktop Gaming Processor","specs":["Socket: AM5","Cores: 8 Cores","Threads: 16 Threads","Base Clock: Not specified in catalog","Boost Clock: 5.0 GHz","Cache: 96MB 3D V-Cache","TDP: 120W"]}
=== PDP ?id=999 (Invalid) ===
{"hasErrorCard":true,"errHeading":"Product Not Found","backHref":"components.html"}
VP 1440x900: {"w":1440,"docScrollW":1425,"overflowX":false}
VP 1024x768: {"w":1024,"docScrollW":1009,"overflowX":false}

YOU MUST TAKE ONE OF THE FOLLOWING TWO ACTIONS: A) either proceed to other relevant work (if any) or, B) simply update the user with a short message (that you have launched the command and will wait for it to finish) and end the turn.
 DO NOTHING ELSE.
``````
</details>

### Assistant Turn [Step 45 | 2026-11-30T11:15:37Z]

Running headless Chrome verification across all viewports for [product-detail.html](file:///C:/Users/Nadeem%20Iqbal/Downloads/TechVault-Website/TechVault-Website/pages/product-detail.html) — waiting for the verification script to finish.

## User Prompt #2 [Step 46 | 2026-11-30T11:35:50Z]

``````markdown
<USER_REQUEST>
The product-detail.html verification appears to be stuck even though viewport results have already been printed.

Stop the hanging verification process. Do not regenerate or overwrite the completed components.html or product-detail.html files.

Inspect the current project and confirm which pages are complete.

Continue implementing compare.html if it has not been completed yet.

After implementation, perform basic checks without running another potentially hanging headless Chrome process.

Preserve all protected shared files and provide a final completion report.
</USER_REQUEST>
<ADDITIONAL_METADATA>
The current local time is: 2026-11-30T16:35:50+05:00.
</ADDITIONAL_METADATA>
``````

---

### Assistant Turn [Step 47 | 2026-11-30T11:35:50Z]

**Tool Calls:**
- `manage_task`: `{"Action":"list"}`
- `run_command`: `{"CommandLine":"Get-ChildItem \"C:\\Users\\Nadeem Iqbal\\Downloads\\TechVault-Website\\TechVault-Website\\pages\" | Where-Object { $_.Name -in @(\u0027components.html\u0027,\u0027product-detail.html\u0027,\u0027compare.html\u0027) } | Select-Object Name, Length, LastWriteTime","WaitMsBeforeAsync":5000,"toolSummary":"Check assigned pages status"}`

<details><summary>Step 48 (GENERIC) Details</summary>

``````
Created At: 2026-11-30T16:35:57+05:00
Completed At: 2026-11-30T16:35:57+05:00
Created At: 2026-11-30T16:35:57+05:00
Completed At: 2026-11-30T16:35:57+05:00
You have 1 background task(s) currently running:
[{"taskId":"23021385-6932-45fb-9501-dfdc9a1527d7/task-44","toolName":"run_command","toolSummary":"Verify product-detail.html in headless Chrome","description":"powershell -NoProfile -ExecutionPolicy Bypass -File \"C:\\Users\\Nadeem Iqbal\\.gemini\\antigravity-cli\\brain\\23021385-6932-45fb-9501-dfdc9a1527d7\\scratch\\verify_pdp.ps1\"","startTime":"2026-11-30T11:15:10Z","logUri":"file:///C:/Users/Nadeem%20Iqbal/.gemini/antigravity-cli/brain/23021385-6932-45fb-9501-dfdc9a1527d7/.system_generated/tasks/task-44.log"}]
``````
</details>

<details><summary>Step 49 (GENERIC) Details</summary>

``````
Created At: 2026-11-30T16:35:57+05:00
Completed At: 2026-11-30T16:36:19+05:00
Created At: 2026-11-30T16:35:57+05:00
Completed At: 2026-11-30T16:36:19+05:00
Command exited with code 0.

Command output:

Name                Length LastWriteTime        
----                ------ -------------        
compare.html         10450 11/30/2026 4:05:19 PM
components.html      58618 11/30/2026 4:12:30 PM
product-detail.html  54849 11/30/2026 4:14:45 PM



``````
</details>

### Assistant Turn [Step 50 | 2026-11-30T11:36:19Z]

**Tool Calls:**
- `manage_task`: `{"Action":"kill","TaskId":"23021385-6932-45fb-9501-dfdc9a1527d7/task-44"}`
- `update_steps`: `{"steps":[{"status":"done","title":"Build and verify components catalog page"},{"status":"done","title":"Build and verify product detail page"},{"status":"in_progress","title":"Build hardware comparison page"},{"status":"pending","title":"Run static and integrity verification checks"}]}`

<details><summary>Step 51 (GENERIC) Details</summary>

``````
Created At: 2026-11-30T16:36:23+05:00
Completed At: 2026-11-30T16:36:24+05:00
Created At: 2026-11-30T16:36:23+05:00
Completed At: 2026-11-30T16:36:24+05:00
Task "23021385-6932-45fb-9501-dfdc9a1527d7/task-44" cancelled.
``````
</details>

<details><summary>Step 52 (GENERIC) Details</summary>

``````
Created At: 2026-11-30T16:36:23+05:00
Completed At: 2026-11-30T16:36:24+05:00
Created At: 2026-11-30T16:36:23+05:00
Completed At: 2026-11-30T16:36:24+05:00
OK
``````
</details>

<details><summary>System Notification [Step 53 | 2026-11-30T11:36:24Z]</summary>

``````
The following is a <SYSTEM_MESSAGE> not actually sent by the user. It is provided by the system as important information to pay attention to.

<SYSTEM_MESSAGE>
[Message] timestamp=2026-11-30T11:36:24Z sender=23021385-6932-45fb-9501-dfdc9a1527d7/task-44 priority=MESSAGE_PRIORITY_LOW content=Task id "23021385-6932-45fb-9501-dfdc9a1527d7/task-44" was canceled with result:
Tool execution was canceled
Log: file:///C:/Users/Nadeem%20Iqbal/.gemini/antigravity-cli/brain/23021385-6932-45fb-9501-dfdc9a1527d7/.system_generated/tasks/task-44.log
</SYSTEM_MESSAGE>
``````
</details>

### Assistant Turn [Step 54 | 2026-11-30T11:36:24Z]

**Tool Calls:**
- `write_file`: `{"Content":"\u003c!DOCTYPE html\u003e\n\u003chtml lang=\"en\"\u003e\n\u003chead\u003e\n  \u003cmeta charset=\"UTF-8\"\u003e\n  \u003cmeta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"\u003e\n  \u003ctitle\u003eHardware Comparison Tool | TechVault — Gaming Gear \u0026amp; PC Parts\u003c/title\u003e\n  \u003cmeta name=\"description\" content=\"Compare up to three PC components side by side on TechVault. Inspect PKR pricing, ratings, availability, and category-specific hardware specifications.\"\u003e\n\n  \u003clink rel=\"icon\" type=\"image/png\" href=\"../assets/images/logo.png\"\u003e\n  \u003clink rel=\"stylesheet\" href=\"../css/style.css\"\u003e\n  \u003clink rel=\"stylesheet\" href=\"../css/pages.css\"\u003e\n\n  \u003cstyle\u003e\n    /* Page-specific styles for Hardware Comparison Tool */\n    .compare-hero {\n      background: linear-gradient(180deg, var(--bg-primary) 0%, var(--bg-secondary) 100%);\n      border-bottom: 1px solid var(--border-light);\n      padding: 2.5rem 0 2rem 0;\n    }\n\n    .compare-breadcrumb {\n      display: flex;\n      align-items: center;\n      flex-wrap: wrap;\n      gap: 0.45rem;\n      font-size: 0.85rem;\n      color: var(--text-muted);\n      margin-bottom: 0.85rem;\n    }\n\n    .compare-breadcrumb a:hover {\n      color: var(--primary-color);\n    }\n\n    .compare-hero-row {\n      display: flex;\n      align-items: flex-end;\n      justify-content: space-between;\n      gap: 1.5rem;\n      flex-wrap: wrap;\n    }\n\n    .compare-hero-title {\n      font-size: 2.2rem;\n      margin-bottom: 0.45rem;\n    }\n\n    .compare-hero-sub {\n      color: var(--text-muted);\n      max-width: 680px;\n      font-size: 1rem;\n    }\n\n    .compare-section {\n      padding: 2.25rem 0 4.5rem 0;\n      background-color: var(--bg-primary);\n    }\n\n    /* Method A: Searchable Dropdown Slots */\n    .slots-panel {\n      background-color: var(--bg-surface);\n      border: 1px solid var(--border-light);\n      border-radius: var(--radius-xl);\n      padding: 1.5rem;\n      box-shadow: var(--shadow-xs);\n      margin-bottom: 2rem;\n    }\n\n    .slots-panel-header {\n      display: flex;\n      align-items: center;\n      justify-content: space-between;\n      gap: 1rem;\n      flex-wrap: wrap;\n      margin-bottom: 1.15rem;\n    }\n\n    .slots-panel-header h2 {\n      font-size: 1.2rem;\n    }\n\n    .slots-grid {\n      display: grid;\n      grid-template-columns: repeat(3, minmax(0, 1fr));\n      gap: 1rem;\n    }\n\n    .slot-box {\n      position: relative;\n      background-color: var(--bg-secondary);\n      border: 1px solid var(--border-light);\n      border-radius: var(--radius-lg);\n      padding: 1rem;\n    }\n\n    .slot-label-row {\n      display: flex;\n      align-items: center;\n      justify-content: space-between;\n      margin-bottom: 0.5rem;\n    }\n\n    .slot-title {\n      font-size: 0.78rem;\n      font-weight: 700;\n      text-transform: uppercase;\n      letter-spacing: 0.05em;\n      color: var(--primary-color);\n    }\n\n    .slot-clear-btn {\n      font-size: 0.75rem;\n      font-weight: 600;\n      color: var(--color-danger);\n      padding: 0.15rem 0.45rem;\n      border-radius: var(--radius-xs);\n    }\n\n    .slot-clear-btn:hover {\n      background-color: var(--color-danger-bg);\n    }\n\n    .slot-input-wrap {\n      position: relative;\n    }\n\n    .slot-search-input {\n      width: 100%;\n      padding: 0.65rem 2.2rem 0.65rem 0.85rem;\n      font-size: 0.875rem;\n      border: 1px solid var(--border-medium);\n      border-radius: var(--radius-md);\n      background-color: var(--bg-surface);\n      color: var(--text-primary);\n      transition: border-color var(--transition-fast);\n    }\n\n    .slot-search-input:focus {\n      border-color: var(--primary-color);\n      box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.12);\n    }\n\n    .slot-dropdown-chevron {\n      position: absolute;\n      right: 0.65rem;\n      top: 50%;\n      transform: translateY(-50%);\n      color: var(--text-muted);\n      pointer-events: none;\n    }\n\n    .slot-dropdown-menu {\n      position: absolute;\n      top: calc(100% + 6px);\n      left: 0;\n      right: 0;\n      max-height: 270px;\n      overflow-y: auto;\n      background-color: var(--bg-surface);\n      border: 1px solid var(--border-medium);\n      border-radius: var(--radius-md);\n      box-shadow: var(--shadow-xl);\n      z-index: 80;\n      display: none;\n      padding: 0.35rem;\n    }\n\n    .slot-dropdown-menu.is-open {\n      display: block;\n    }\n\n    .slot-option-btn {\n      width: 100%;\n      display: flex;\n      align-items: center;\n      gap: 0.65rem;\n      padding: 0.55rem 0.65rem;\n      border-radius: var(--radius-sm);\n      text-align: left;\n      transition: background-color var(--transition-fast);\n    }\n\n    .slot-option-btn:hover:not(:disabled) {\n      background-color: var(--bg-secondary);\n    }\n\n    .slot-option-btn:disabled {\n      opacity: 0.55;\n      cursor: not-allowed;\n    }\n\n    .slot-option-btn.is-current {\n      background-color: var(--primary-subtle);\n    }\n\n    .slot-option-thumb {\n      width: 36px;\n      height: 36px;\n      border-radius: var(--radius-xs);\n      object-fit: cover;\n      border: 1px solid var(--border-light);\n      flex-shrink: 0;\n    }\n\n    .slot-option-meta {\n      flex: 1;\n      min-width: 0;\n    }\n\n    .slot-option-name {\n      font-size: 0.825rem;\n      font-weight: 600;\n      color: var(--text-primary);\n      white-space: nowrap;\n      overflow: hidden;\n      text-overflow: ellipsis;\n    }\n\n    .slot-option-sub {\n      font-size: 0.725rem;\n      color: var(--text-muted);\n    }\n\n    .slot-selected-chip {\n      margin-top: 0.6rem;\n      display: flex;\n      align-items: center;\n      gap: 0.55rem;\n      padding: 0.5rem 0.65rem;\n      background-color: var(--bg-surface);\n      border: 1px solid var(--primary-border);\n      border-radius: var(--radius-md);\n      font-size: 0.8rem;\n    }\n\n    .slot-selected-chip img {\n      width: 30px;\n      height: 30px;\n      border-radius: var(--radius-xs);\n      object-fit: cover;\n      flex-shrink: 0;\n    }\n\n    /* Comparison Workspace */\n    .compare-workspace {\n      background-color: var(--bg-surface);\n      border: 1px solid var(--border-light);\n      border-radius: var(--radius-xl);\n      padding: 1.5rem;\n      box-shadow: var(--shadow-xs);\n      margin-bottom: 2.5rem;\n    }\n\n    .compare-toolbar {\n      display: flex;\n      align-items: center;\n      justify-content: space-between;\n      gap: 1rem;\n      flex-wrap: wrap;\n      padding-bottom: 1.15rem;\n      margin-bottom: 1.25rem;\n      border-bottom: 1px solid var(--border-light);\n    }\n\n    .compare-toolbar-actions {\n      display: flex;\n      align-items: center;\n      gap: 0.65rem;\n      flex-wrap: wrap;\n    }\n\n    .compare-legend {\n      display: flex;\n      align-items: center;\n      gap: 0.75rem;\n      flex-wrap: wrap;\n      margin-bottom: 1rem;\n      font-size: 0.78rem;\n    }\n\n    .legend-pill {\n      display: inline-flex;\n      align-items: center;\n      gap: 0.3rem;\n      padding: 0.2rem 0.6rem;\n      border-radius: var(--radius-full);\n      font-weight: 600;\n    }\n\n    .pill-better {\n      background-color: var(--color-success-bg);\n      color: var(--color-success);\n      border: 1px solid var(--color-success-border);\n    }\n\n    .pill-differs {\n      background-color: var(--color-warning-bg);\n      color: var(--text-primary);\n      border: 1px solid var(--border-medium);\n    }\n\n    .pill-same {\n      background-color: var(--bg-tertiary);\n      color: var(--text-muted);\n      border: 1px solid var(--border-light);\n    }\n\n    .mixed-category-notice {\n      background-color: var(--primary-subtle);\n      border: 1px solid var(--primary-border);\n      border-left: 4px solid var(--primary-color);\n      border-radius: var(--radius-md);\n      padding: 0.9rem 1.1rem;\n      font-size: 0.875rem;\n      color: var(--text-secondary);\n      margin-bottom: 1.25rem;\n    }\n\n    /* Comparison Table */\n    .compare-table-scroll {\n      width: 100%;\n      overflow-x: auto;\n      -webkit-overflow-scrolling: touch;\n      border: 1px solid var(--border-light);\n      border-radius: var(--radius-lg);\n    }\n\n    .compare-table {\n      width: 100%;\n      min-width: 660px;\n      border-collapse: collapse;\n      background-color: var(--bg-surface);\n    }\n\n    .compare-table th,\n    .compare-table td {\n      padding: 1rem;\n      border-bottom: 1px solid var(--border-light);\n      border-right: 1px solid var(--border-light);\n      vertical-align: top;\n      text-align: left;\n      font-size: 0.88rem;\n    }\n\n    .compare-table tr:last-child th,\n    .compare-table tr:last-child td {\n      border-bottom: none;\n    }\n\n    .compare-table th:last-child,\n    .compare-table td:last-child {\n      border-right: none;\n    }\n\n    .compare-attr-col {\n      width: 210px;\n      min-width: 170px;\n      background-color: var(--bg-secondary);\n      font-weight: 700;\n      color: var(--text-primary);\n    }\n\n    .compare-row-differs .compare-attr-col {\n      border-left: 3px solid var(--color-warning);\n    }\n\n    .compare-row-same .compare-attr-col {\n      border-left: 3px solid var(--border-medium);\n    }\n\n    .compare-row-status {\n      display: inline-block;\n      margin-top: 0.35rem;\n      font-size: 0.7rem;\n      font-weight: 700;\n      padding: 0.12rem 0.48rem;\n      border-radius: var(--radius-full);\n    }\n\n    .compare-product-head {\n      display: flex;\n      flex-direction: column;\n      gap: 0.65rem;\n    }\n\n    .compare-head-img-wrap {\n      width: 100%;\n      height: 150px;\n      background-color: var(--bg-secondary);\n      border-radius: var(--radius-md);\n      overflow: hidden;\n      border: 1px solid var(--border-light);\n    }\n\n    .compare-head-img {\n      width: 100%;\n      height: 100%;\n      object-fit: cover;\n    }\n\n    .compare-head-title {\n      font-family: var(--font-heading);\n      font-size: 0.975rem;\n      font-weight: 700;\n      color: var(--text-primary);\n      line-height: 1.3;\n    }\n\n    .compare-head-title:hover {\n      color: var(--primary-color);\n    }\n\n    .compare-head-btns {\n      display: flex;\n      align-items: center;\n      gap: 0.45rem;\n      flex-wrap: wrap;\n      margin-top: auto;\n    }\n\n    .compare-cell-best {\n      background-color: var(--color-success-bg);\n    }\n\n    .compare-cell-diff {\n      background-color: var(--color-warning-bg);\n    }\n\n    .compare-val-main {\n      font-weight: 600;\n      color: var(--text-primary);\n      font-variant-numeric: tabular-nums;\n    }\n\n    .compare-indicator {\n      display: inline-flex;\n      align-items: center;\n      gap: 0.25rem;\n      margin-top: 0.35rem;\n      font-size: 0.72rem;\n      font-weight: 700;\n      padding: 0.15rem 0.5rem;\n      border-radius: var(--radius-full);\n    }\n\n    .native-specs-list {\n      display: flex;\n      flex-direction: column;\n      gap: 0.4rem;\n    }\n\n    .native-spec-chip {\n      background-color: var(--bg-secondary);\n      border: 1px solid var(--border-light);\n      border-radius: var(--radius-sm);\n      padding: 0.35rem 0.55rem;\n      font-size: 0.8rem;\n      color: var(--text-primary);\n    }\n\n    /* Empty State */\n    .compare-empty-state {\n      text-align: center;\n      padding: 3.5rem 1.25rem;\n      background-color: var(--bg-secondary);\n      border: 1px dashed var(--border-medium);\n      border-radius: var(--radius-lg);\n    }\n\n    .compare-empty-state h3 {\n      margin-bottom: 0.5rem;\n    }\n\n    .compare-empty-state p {\n      color: var(--text-muted);\n      max-width: 540px;\n      margin: 0 auto 1.35rem auto;\n    }\n\n    .compare-empty-actions {\n      display: flex;\n      align-items: center;\n      justify-content: center;\n      gap: 0.75rem;\n      flex-wrap: wrap;\n    }\n\n    /* Method B: Selectable Product Cards */\n    .picker-header {\n      display: flex;\n      align-items: flex-end;\n      justify-content: space-between;\n      gap: 1rem;\n      flex-wrap: wrap;\n      margin-bottom: 1.25rem;\n    }\n\n    .picker-cards-grid {\n      display: grid;\n      grid-template-columns: repeat(4, minmax(0, 1fr));\n      gap: 1.25rem;\n    }\n\n    .picker-card.is-selected {\n      border-color: var(--primary-color);\n      box-shadow: 0 0 0 2px rgba(37, 99, 235, 0.16);\n    }\n\n    @media (max-width: 1150px) {\n      .picker-cards-grid {\n        grid-template-columns: repeat(2, minmax(0, 1fr));\n      }\n    }\n\n    @media (max-width: 900px) {\n      .slots-grid {\n        grid-template-columns: 1fr;\n      }\n    }\n\n    @media (max-width: 640px) {\n      .compare-hero-title {\n        font-size: 1.7rem;\n      }\n\n      .slots-panel,\n      .compare-workspace {\n        padding: 1rem;\n      }\n\n      .picker-cards-grid {\n        grid-template-columns: 1fr;\n      }\n    }\n  \u003c/style\u003e\n\u003c/head\u003e\n\u003cbody\u003e\n\n  \u003c!-- ================= ANNOUNCEMENT BAR ================= --\u003e\n  \u003caside class=\"announcement-bar\" role=\"region\" aria-label=\"Announcement\"\u003e\n    \u003cdiv class=\"container\"\u003e\n      \u003cdiv class=\"announcement-text\"\u003e\n        \u003cspan class=\"announcement-badge\"\u003eCAMPUS HUB\u003c/span\u003e\n        \u003cspan id=\"announcement-dynamic-text\"\u003eFree express shipping on PC builds over PKR 25,000 • 2-Year Official Brand Warranty\u003c/span\u003e\n      \u003c/div\u003e\n      \u003cdiv class=\"announcement-contact\"\u003e\n        \u003cspan\u003eHelpline: \u003ca href=\"tel:+924235789911\" class=\"dynamic-phone-link\"\u003e+92 (0) 42 3578 9911\u003c/a\u003e\u003c/span\u003e\n        \u003cspan\u003e•\u003c/span\u003e\n        \u003ca href=\"contact.html\"\u003eStore Locator\u003c/a\u003e\n      \u003c/div\u003e\n    \u003c/div\u003e\n  \u003c/aside\u003e\n\n  \u003c!-- ================= STICKY NAVBAR ================= --\u003e\n  \u003cheader class=\"site-header\"\u003e\n    \u003cdiv class=\"container\"\u003e\n      \u003cnav class=\"navbar\" aria-label=\"Main Navigation\"\u003e\n\n        \u003ca href=\"../index.html\" class=\"brand-logo-link\" aria-label=\"TechVault Home\"\u003e\n          \u003cimg src=\"../assets/images/logo.png\" alt=\"TechVault Logo\" class=\"brand-logo-image\" onerror=\"this.style.display=\u0027none\u0027; if(this.nextElementSibling) this.nextElementSibling.style.display=\u0027flex\u0027;\"\u003e\n          \u003cdiv class=\"brand-text-fallback\"\u003e\n            \u003cspan class=\"brand-title\"\u003e\u003cspan\u003eTech\u003c/span\u003eVault\u003c/span\u003e\n            \u003cspan class=\"brand-sub\"\u003eGaming Gear \u0026amp; PC Parts\u003c/span\u003e\n          \u003c/div\u003e\n        \u003c/a\u003e\n\n        \u003cul class=\"nav-menu\"\u003e\n          \u003cli class=\"nav-item\"\u003e\n            \u003ca href=\"../index.html\" class=\"nav-link\"\u003eHome\u003c/a\u003e\n          \u003c/li\u003e\n          \u003cli class=\"nav-item has-dropdown\"\u003e\n            \u003ca href=\"gpus.html\" class=\"nav-link\"\u003e\n              Shop Hardware\n              \u003csvg class=\"dropdown-arrow\" width=\"14\" height=\"14\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"\u003e\u003cpath d=\"m6 9 6 6 6-6\"/\u003e\u003c/svg\u003e\n            \u003c/a\u003e\n            \u003cdiv class=\"dropdown-menu\"\u003e\n              \u003ca href=\"gpus.html\" class=\"dropdown-item\"\u003eGraphics Cards (GPUs)\u003c/a\u003e\n              \u003ca href=\"processors.html\" class=\"dropdown-item\"\u003eProcessors (CPUs)\u003c/a\u003e\n              \u003ca href=\"peripherals.html\" class=\"dropdown-item\"\u003eKeyboards \u0026amp; Mice\u003c/a\u003e\n              \u003ca href=\"monitors.html\" class=\"dropdown-item\"\u003eGaming Monitors\u003c/a\u003e\n              \u003ca href=\"pc-builder.html\" class=\"dropdown-item\" style=\"color: var(--primary-color); font-weight: 600;\"\u003eCustom PC Builder\u003c/a\u003e\n            \u003c/div\u003e\n          \u003c/li\u003e\n          \u003cli class=\"nav-item\"\u003e\n            \u003ca href=\"about.html\" class=\"nav-link\"\u003eAbout Us\u003c/a\u003e\n          \u003c/li\u003e\n          \u003cli class=\"nav-item\"\u003e\n            \u003ca href=\"contact.html\" class=\"nav-link\"\u003eContact \u0026amp; Support\u003c/a\u003e\n          \u003c/li\u003e\n        \u003c/ul\u003e\n\n        \u003cdiv class=\"nav-actions\"\u003e\n          \u003cbutton type=\"button\" class=\"nav-action-btn search-trigger-btn\" aria-label=\"Search\"\u003e\n            \u003csvg width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"\u003e\u003ccircle cx=\"11\" cy=\"11\" r=\"8\"/\u003e\u003cpath d=\"m21 21-4.3-4.3\"/\u003e\u003c/svg\u003e\n          \u003c/button\u003e\n          \u003ca href=\"contact.html\" class=\"nav-action-btn\" aria-label=\"Account\"\u003e\n            \u003csvg width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"\u003e\u003cpath d=\"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2\"/\u003e\u003ccircle cx=\"12\" cy=\"7\" r=\"4\"/\u003e\u003c/svg\u003e\n          \u003c/a\u003e\n          \u003cbutton type=\"button\" class=\"nav-action-btn cart-btn cart-trigger-btn\" aria-label=\"Cart\"\u003e\n            \u003csvg width=\"21\" height=\"21\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"\u003e\u003ccircle cx=\"8\" cy=\"21\" r=\"1\"/\u003e\u003ccircle cx=\"19\" cy=\"21\" r=\"1\"/\u003e\u003cpath d=\"M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12\"/\u003e\u003c/svg\u003e\n            \u003cspan class=\"cart-count-badge\" style=\"display: none;\"\u003e0\u003c/span\u003e\n          \u003c/button\u003e\n          \u003cbutton type=\"button\" class=\"mobile-menu-toggle\" id=\"mobile-menu-toggle\" aria-label=\"Menu\"\u003e\n            \u003csvg width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"\u003e\u003cline x1=\"4\" x2=\"20\" y1=\"12\" y2=\"12\"/\u003e\u003cline x1=\"4\" x2=\"20\" y1=\"6\" y2=\"6\"/\u003e\u003cline x1=\"4\" x2=\"20\" y1=\"18\" y2=\"18\"/\u003e\u003c/svg\u003e\n          \u003c/button\u003e\n        \u003c/div\u003e\n\n      \u003c/nav\u003e\n    \u003c/div\u003e\n  \u003c/header\u003e\n\n  \u003c!-- ================= SLIDE-OVER CART DRAWER ================= --\u003e\n  \u003cdiv class=\"cart-drawer-overlay\" id=\"cart-drawer-overlay\"\u003e\n    \u003cdiv class=\"cart-drawer\"\u003e\n      \u003cdiv class=\"cart-drawer-header\"\u003e\n        \u003ch3 class=\"cart-drawer-title\"\u003eYour Hardware Cart\u003c/h3\u003e\n        \u003cbutton type=\"button\" class=\"cart-drawer-close\" id=\"cart-drawer-close\"\u003e✕\u003c/button\u003e\n      \u003c/div\u003e\n      \u003cdiv class=\"cart-shipping-meter\"\u003e\n        \u003cdiv class=\"shipping-meter-text\" id=\"shipping-meter-status\"\u003eAdd PKR 25,000 for Free Express Delivery!\u003c/div\u003e\n        \u003cdiv class=\"shipping-progress-bg\"\u003e\n          \u003cdiv class=\"shipping-progress-fill\" id=\"shipping-meter-bar\"\u003e\u003c/div\u003e\n        \u003c/div\u003e\n      \u003c/div\u003e\n      \u003cdiv class=\"cart-drawer-body\"\u003e\n        \u003cdiv class=\"cart-empty-state\" id=\"cart-drawer-empty\"\u003e\n          \u003ch4\u003eYour cart is empty\u003c/h4\u003e\n          \u003cp\u003eExplore our catalog to add gaming components.\u003c/p\u003e\n          \u003ca href=\"../index.html#featured-products\" class=\"btn btn-primary btn-sm\"\u003eExplore Gear\u003c/a\u003e\n        \u003c/div\u003e\n        \u003cdiv id=\"cart-drawer-items\"\u003e\u003c/div\u003e\n      \u003c/div\u003e\n      \u003cdiv class=\"cart-drawer-footer\" id=\"cart-drawer-footer\" style=\"display: none;\"\u003e\n        \u003cdiv class=\"cart-subtotal-row\"\u003e\n          \u003cspan\u003eSubtotal\u003c/span\u003e\n          \u003cspan class=\"cart-subtotal-amount\" id=\"cart-drawer-subtotal\"\u003ePKR 0\u003c/span\u003e\n        \u003c/div\u003e\n        \u003cbutton type=\"button\" class=\"btn btn-primary btn-block btn-lg\" id=\"cart-drawer-checkout\"\u003eCheckout\u003c/button\u003e\n        \u003cbutton type=\"button\" class=\"btn btn-outline btn-block btn-sm\" id=\"cart-drawer-clear\" style=\"margin-top: 0.5rem;\"\u003eClear\u003c/button\u003e\n      \u003c/div\u003e\n    \u003c/div\u003e\n  \u003c/div\u003e\n\n  \u003c!-- ================= MOBILE DRAWER ================= --\u003e\n  \u003cdiv class=\"mobile-drawer-overlay\" id=\"mobile-drawer-overlay\"\u003e\n    \u003cdiv class=\"mobile-drawer\"\u003e\n      \u003cdiv class=\"mobile-drawer-header\"\u003e\n        \u003cspan class=\"brand-title\"\u003e\u003cspan\u003eTech\u003c/span\u003eVault\u003c/span\u003e\n        \u003cbutton type=\"button\" class=\"btn-icon\" id=\"mobile-drawer-close\"\u003e✕\u003c/button\u003e\n      \u003c/div\u003e\n      \u003cdiv class=\"mobile-drawer-nav\"\u003e\n        \u003ca href=\"../index.html\" class=\"mobile-nav-link\"\u003eHome\u003c/a\u003e\n        \u003ca href=\"gpus.html\" class=\"mobile-nav-link\"\u003eGraphics Cards\u003c/a\u003e\n        \u003ca href=\"processors.html\" class=\"mobile-nav-link\"\u003eProcessors\u003c/a\u003e\n        \u003ca href=\"peripherals.html\" class=\"mobile-nav-link\"\u003ePeripherals\u003c/a\u003e\n        \u003ca href=\"monitors.html\" class=\"mobile-nav-link\"\u003eMonitors\u003c/a\u003e\n        \u003ca href=\"pc-builder.html\" class=\"mobile-nav-link\" style=\"color: var(--primary-color);\"\u003ePC Builder\u003c/a\u003e\n        \u003ca href=\"about.html\" class=\"mobile-nav-link\"\u003eAbout Us\u003c/a\u003e\n        \u003ca href=\"contact.html\" class=\"mobile-nav-link\"\u003eContact \u0026amp; Support\u003c/a\u003e\n      \u003c/div\u003e\n    \u003c/div\u003e\n  \u003c/div\u003e\n\n  \u003c!-- ================= SEARCH MODAL ================= --\u003e\n  \u003cdiv class=\"search-modal-overlay\" id=\"search-modal-overlay\"\u003e\n    \u003cdiv class=\"search-modal\"\u003e\n      \u003cdiv class=\"search-input-wrapper\"\u003e\n        \u003cinput type=\"text\" id=\"global-search-input\" placeholder=\"Search hardware catalog...\"\u003e\n        \u003cbutton type=\"button\" class=\"btn-icon\" id=\"search-modal-close\"\u003e✕\u003c/button\u003e\n      \u003c/div\u003e\n      \u003cdiv class=\"search-results-container\" id=\"search-modal-results\"\u003e\u003c/div\u003e\n    \u003c/div\u003e\n  \u003c/div\u003e\n\n  \u003c!-- ================= MAIN CONTENT ================= --\u003e\n  \u003cmain id=\"page-content\"\u003e\n    \u003csection class=\"compare-hero\"\u003e\n      \u003cdiv class=\"container\"\u003e\n        \u003cnav class=\"compare-breadcrumb\" aria-label=\"Breadcrumb\"\u003e\n          \u003ca href=\"../index.html\"\u003eHome\u003c/a\u003e\n          \u003cspan\u003e/\u003c/span\u003e\n          \u003ca href=\"components.html\"\u003eComponents\u003c/a\u003e\n          \u003cspan\u003e/\u003c/span\u003e\n          \u003cspan aria-current=\"page\"\u003eHardware Comparison Tool\u003c/span\u003e\n        \u003c/nav\u003e\n\n        \u003cdiv class=\"compare-hero-row\"\u003e\n          \u003cdiv\u003e\n            \u003cspan class=\"section-tag\"\u003eSide-by-Side Spec Matrix\u003c/span\u003e\n            \u003ch1 class=\"compare-hero-title\"\u003eHardware Comparison Tool\u003c/h1\u003e\n            \u003cp class=\"compare-hero-sub\"\u003e\n              Compare up to three PC components or gaming products side by side. Evaluate PKR pricing, customer ratings, availability, and highlighted specification differences.\n            \u003c/p\u003e\n          \u003c/div\u003e\n          \u003ca href=\"components.html\" class=\"btn btn-outline btn-sm\"\u003e\n            ← Browse Components Catalog\n          \u003c/a\u003e\n        \u003c/div\u003e\n      \u003c/div\u003e\n    \u003c/section\u003e\n\n    \u003csection class=\"compare-section\"\u003e\n      \u003cdiv class=\"container\"\u003e\n        \u003c!-- Method A: Three Searchable Dropdown Slots --\u003e\n        \u003csection class=\"slots-panel\" aria-label=\"Searchable product comparison slots\"\u003e\n          \u003cdiv class=\"slots-panel-header\"\u003e\n            \u003cdiv\u003e\n              \u003ch2\u003eMethod A — Search \u0026amp; Select Comparison Slots (Max 3)\u003c/h2\u003e\n              \u003cp class=\"text-muted\" style=\"font-size:0.85rem;\"\u003eSearch by product name or brand in any slot, or replace/remove items anytime.\u003c/p\u003e\n            \u003c/div\u003e\n            \u003cbutton type=\"button\" class=\"btn btn-secondary btn-sm\" id=\"slots-clear-all-btn\"\u003eClear All\u003c/button\u003e\n          \u003c/div\u003e\n          \u003cdiv class=\"slots-grid\" id=\"compare-slots-grid\"\u003e\u003c/div\u003e\n        \u003c/section\u003e\n\n        \u003c!-- Side-by-Side Comparison Workspace --\u003e\n        \u003csection class=\"compare-workspace\" aria-label=\"Comparison Table\"\u003e\n          \u003cdiv class=\"compare-toolbar\"\u003e\n            \u003cdiv\u003e\n              \u003ch2 style=\"font-size:1.3rem;\" id=\"compare-count-heading\"\u003eSelected for Comparison (0/3)\u003c/h2\u003e\n              \u003cp class=\"text-muted\" style=\"font-size:0.825rem;\"\u003eSpecifications and prices load directly from the TechVault catalog.\u003c/p\u003e\n            \u003c/div\u003e\n            \u003cdiv class=\"compare-toolbar-actions\"\u003e\n              \u003cbutton type=\"button\" class=\"btn btn-outline btn-sm\" id=\"add-another-btn\"\u003e+ Add Another Product\u003c/button\u003e\n              \u003cbutton type=\"button\" class=\"btn btn-secondary btn-sm\" id=\"workspace-clear-all-btn\"\u003eClear All\u003c/button\u003e\n            \u003c/div\u003e\n          \u003c/div\u003e\n\n          \u003cdiv class=\"compare-legend\"\u003e\n            \u003cspan class=\"legend-pill pill-better\"\u003e↑ / ↓ Clear Advantage\u003c/span\u003e\n            \u003cspan class=\"legend-pill pill-differs\"\u003eDiffers (Non-ranked / Context-dependent)\u003c/span\u003e\n            \u003cspan class=\"legend-pill pill-same\"\u003eIdentical Across Selection\u003c/span\u003e\n          \u003c/div\u003e\n\n          \u003cdiv id=\"compare-table-area\"\u003e\u003c/div\u003e\n        \u003c/section\u003e\n\n        \u003c!-- Method B: Selectable Product Cards --\u003e\n        \u003csection aria-labelledby=\"picker-cards-heading\"\u003e\n          \u003cdiv class=\"picker-header\"\u003e\n            \u003cdiv\u003e\n              \u003cspan class=\"section-tag\" style=\"margin-bottom:0.35rem;\"\u003eMethod B — Quick Card Selection\u003c/span\u003e\n              \u003ch2 id=\"picker-cards-heading\" style=\"font-size:1.45rem;\"\u003eSelect Hardware from Catalog Cards\u003c/h2\u003e\n            \u003c/div\u003e\n            \u003cdiv class=\"category-pills\" id=\"picker-category-pills\"\u003e\u003c/div\u003e\n          \u003c/div\u003e\n          \u003cdiv class=\"picker-cards-grid\" id=\"picker-cards-grid\"\u003e\u003c/div\u003e\n        \u003c/section\u003e\n      \u003c/div\u003e\n    \u003c/section\u003e\n  \u003c/main\u003e\n\n  \u003c!-- ================= SHARED FOOTER ================= --\u003e\n  \u003cfooter class=\"site-footer\"\u003e\n    \u003cdiv class=\"container\"\u003e\n      \u003cdiv class=\"footer-top\"\u003e\n        \u003cdiv class=\"footer-brand\"\u003e\n          \u003ca href=\"../index.html\" class=\"footer-brand-logo\" aria-label=\"TechVault Home\"\u003e\n            \u003cimg src=\"../assets/images/logo-light.png\" alt=\"TechVault Logo\" class=\"footer-logo-image\" onerror=\"this.src=\u0027../assets/images/logo.png\u0027; this.style.filter=\u0027brightness(0) invert(1)\u0027;\"\u003e\n            \u003cspan class=\"brand-title footer-brand-fallback\" style=\"color: #FFFFFF;\"\u003e\u003cspan\u003eTech\u003c/span\u003eVault\u003c/span\u003e\n          \u003c/a\u003e\n          \u003cp\u003eVerified gaming hardware, custom rigs, and tournament peripherals with nationwide official warranty.\u003c/p\u003e\n        \u003c/div\u003e\n        \u003cdiv\u003e\n          \u003ch4 class=\"footer-col-title\"\u003eShop Hardware\u003c/h4\u003e\n          \u003cul class=\"footer-links\"\u003e\n            \u003cli\u003e\u003ca href=\"gpus.html\" class=\"footer-link\"\u003eGraphics Cards (GPUs)\u003c/a\u003e\u003c/li\u003e\n            \u003cli\u003e\u003ca href=\"processors.html\" class=\"footer-link\"\u003eProcessors (CPUs)\u003c/a\u003e\u003c/li\u003e\n            \u003cli\u003e\u003ca href=\"peripherals.html\" class=\"footer-link\"\u003eKeyboards \u0026amp; Mice\u003c/a\u003e\u003c/li\u003e\n            \u003cli\u003e\u003ca href=\"pc-builder.html\" class=\"footer-link\"\u003eCustom PC Builder\u003c/a\u003e\u003c/li\u003e\n          \u003c/ul\u003e\n        \u003c/div\u003e\n        \u003cdiv\u003e\n          \u003ch4 class=\"footer-col-title\"\u003eCustomer Support\u003c/h4\u003e\n          \u003cul class=\"footer-links\"\u003e\n            \u003cli\u003e\u003ca href=\"contact.html\" class=\"footer-link\"\u003eWarranty Lookup Tool\u003c/a\u003e\u003c/li\u003e\n            \u003cli\u003e\u003ca href=\"contact.html\" class=\"footer-link\"\u003eSupport \u0026amp; RMA Desk\u003c/a\u003e\u003c/li\u003e\n            \u003cli\u003e\u003ca href=\"contact.html#faqs\" class=\"footer-link\"\u003eHardware FAQs\u003c/a\u003e\u003c/li\u003e\n          \u003c/ul\u003e\n        \u003c/div\u003e\n        \u003cdiv\u003e\n          \u003ch4 class=\"footer-col-title\"\u003eAcademic Showcase\u003c/h4\u003e\n          \u003cp style=\"font-size: 0.85rem; color: #94A3B8;\"\u003eBuilt by TechVault Team for University Web Development Coursework.\u003c/p\u003e\n        \u003c/div\u003e\n      \u003c/div\u003e\n      \u003cdiv class=\"footer-bottom\"\u003e\n        \u003cdiv class=\"container\" style=\"padding: 0;\"\u003e\n          \u003cdiv class=\"footer-credit\"\u003e© 2026 TechVault Pakistan. Academic Showcase.\u003c/div\u003e\n          \u003cdiv class=\"footer-disclosure\"\u003e* Product visuals curated for university coursework purposes.\u003c/div\u003e\n        \u003c/div\u003e\n      \u003c/div\u003e\n    \u003c/div\u003e\n  \u003c/footer\u003e\n\n  \u003cdiv class=\"toast-container\" id=\"toast-container\"\u003e\u003c/div\u003e\n  \u003cscript src=\"../js/data.js\"\u003e\u003c/script\u003e\n  \u003cscript src=\"../js/main.js\"\u003e\u003c/script\u003e\n\n  \u003cscript\u003e\n    (function () {\n      \u0027use strict\u0027;\n\n      const COMPARE_KEY = \u0027techvault_compare_ids_v1\u0027;\n      const SELECTED_PRODUCT_KEY = \u0027techvault_selected_product_id\u0027;\n      const MAX_COMPARE = 3;\n\n      const FALLBACK_IMG = \"data:image/svg+xml,%3Csvg xmlns=\u0027http://www.w3.org/2000/svg\u0027 width=\u0027400\u0027 height=\u0027300\u0027 viewBox=\u00270 0 400 300\u0027%3E%3Crect width=\u0027400\u0027 height=\u0027300\u0027 fill=\u0027%23F1F5F9\u0027/%3E%3Ctext x=\u002750%25\u0027 y=\u002750%25\u0027 dominant-baseline=\u0027middle\u0027 text-anchor=\u0027middle\u0027 fill=\u0027%2364748B\u0027 font-family=\u0027sans-serif\u0027 font-size=\u002716\u0027%3EImage Unavailable%3C/text%3E%3C/svg%3E\";\n\n      const catalog = Array.isArray(window.PRODUCTS) ? window.PRODUCTS : (typeof PRODUCTS !== \u0027undefined\u0027 ? PRODUCTS : []);\n      const esc = typeof window.escapeHtml === \u0027function\u0027 ? window.escapeHtml : function (s) {\n        return String(s || \u0027\u0027).replace(/\u0026/g, \u0027\u0026amp;\u0027).replace(/\u003c/g, \u0027\u0026lt;\u0027).replace(/\u003e/g, \u0027\u0026gt;\u0027).replace(/\"/g, \u0027\u0026quot;\u0027).replace(/\u0027/g, \u0027\u0026#039;\u0027);\n      };\n\n      function fmtPKR(val) {\n        return \u0027PKR \u0027 + Number(val || 0).toLocaleString(\u0027en-US\u0027);\n      }\n\n      // Slot array of length 3, each entry is productId (number) or null\n      let slots = [null, null, null];\n      let pickerCategory = \u0027all\u0027;\n\n      function getProduct(id) {\n        return catalog.find(function (p) { return p.id === Number(id); }) || null;\n      }\n\n      function getSelectedIds() {\n        return slots.filter(function (id) { return id !== null; });\n      }\n\n      function saveSlots() {\n        try {\n          localStorage.setItem(COMPARE_KEY, JSON.stringify(getSelectedIds()));\n        } catch (e) {\n          /* ignore storage errors */\n        }\n      }\n\n      function loadInitialSlots() {\n        let initialIds = [];\n        try {\n          const raw = JSON.parse(localStorage.getItem(COMPARE_KEY) || \u0027[]\u0027);\n          if (Array.isArray(raw)) {\n            raw.forEach(function (item) {\n              const num = Number(item);\n              if (getProduct(num) \u0026\u0026 initialIds.indexOf(num) === -1 \u0026\u0026 initialIds.length \u003c MAX_COMPARE) {\n                initialIds.push(num);\n              }\n            });\n          }\n        } catch (e) {\n          initialIds = [];\n        }\n\n        const params = new URLSearchParams(window.location.search);\n        const idsParam = params.get(\u0027ids\u0027);\n        if (idsParam) {\n          const parsed = idsParam.split(\u0027,\u0027).map(Number).filter(function (n) { return Boolean(getProduct(n)); });\n          if (parsed.length) {\n            initialIds = [];\n            parsed.forEach(function (n) {\n              if (initialIds.indexOf(n) === -1 \u0026\u0026 initialIds.length \u003c MAX_COMPARE) {\n                initialIds.push(n);\n              }\n            });\n          }\n        }\n\n        const addParam = params.get(\u0027add\u0027);\n        if (addParam) {\n          const addId = Number(addParam);\n          if (getProduct(addId) \u0026\u0026 initialIds.indexOf(addId) === -1) {\n            if (initialIds.length \u003c MAX_COMPARE) {\n              initialIds.push(addId);\n            } else {\n              if (typeof window.showToast === \u0027function\u0027) {\n                window.showToast(\u0027Compare list already has 3 items. Remove one to add another.\u0027, \u0027warning\u0027);\n              }\n            }\n          }\n        }\n\n        slots = [\n          initialIds[0] || null,\n          initialIds[1] || null,\n          initialIds[2] || null\n        ];\n        saveSlots();\n      }\n\n      function setSlotProduct(slotIndex, productId) {\n        const id = productId === null ? null : Number(productId);\n        if (id !== null) {\n          const existingSlot = slots.indexOf(id);\n          if (existingSlot !== -1 \u0026\u0026 existingSlot !== slotIndex) {\n            if (typeof window.showToast === \u0027function\u0027) {\n              window.showToast(\u0027This product is already selected in Slot \u0027 + (existingSlot + 1) + \u0027.\u0027, \u0027warning\u0027);\n            }\n            return false;\n          }\n        }\n        slots[slotIndex] = id;\n        saveSlots();\n        renderAll();\n        return true;\n      }\n\n      function addProductToFirstOpenSlot(productId) {\n        const id = Number(productId);\n        const prod = getProduct(id);\n        if (!prod) return;\n\n        const existingIdx = slots.indexOf(id);\n        if (existingIdx !== -1) {\n          if (typeof window.showToast === \u0027function\u0027) {\n            window.showToast(\u0027\"\u0027 + prod.name + \u0027\" is already in your comparison.\u0027, \u0027warning\u0027);\n          }\n          return;\n        }\n\n        const emptyIdx = slots.indexOf(null);\n        if (emptyIdx === -1) {\n          if (typeof window.showToast === \u0027function\u0027) {\n            window.showToast(\u0027Maximum 3 products can be compared. Remove one first.\u0027, \u0027warning\u0027);\n          }\n          return;\n        }\n\n        slots[emptyIdx] = id;\n        saveSlots();\n        if (typeof window.showToast === \u0027function\u0027) {\n          window.showToast(\u0027Added \"\u0027 + prod.name + \u0027\" to Slot \u0027 + (emptyIdx + 1) + \u0027.\u0027, \u0027success\u0027);\n        }\n        renderAll();\n      }\n\n      function removeProductById(productId) {\n        const id = Number(productId);\n        const idx = slots.indexOf(id);\n        if (idx !== -1) {\n          const prod = getProduct(id);\n          slots[idx] = null;\n          saveSlots();\n          if (prod \u0026\u0026 typeof window.showToast === \u0027function\u0027) {\n            window.showToast(\u0027Removed \"\u0027 + prod.name + \u0027\" from comparison.\u0027, \u0027info\u0027);\n          }\n          renderAll();\n        }\n      }\n\n      function clearAll() {\n        if (getSelectedIds().length === 0) return;\n        slots = [null, null, null];\n        saveSlots();\n        if (typeof window.showToast === \u0027function\u0027) {\n          window.showToast(\u0027Cleared all products from comparison.\u0027, \u0027info\u0027);\n        }\n        renderAll();\n      }\n\n      function renderStars(rating) {\n        const full = Math.round(Number(rating) || 0);\n        let out = \u0027\u0027;\n        for (let i = 1; i \u003c= 5; i++) out += i \u003c= full ? \u0027★\u0027 : \u0027☆\u0027;\n        return out;\n      }\n\n      /* ---------------- METHOD A: SEARCHABLE DROPDOWNS ---------------- */\n      function renderSlots() {\n        const grid = document.getElementById(\u0027compare-slots-grid\u0027);\n        if (!grid) return;\n\n        grid.innerHTML = slots.map(function (selectedId, idx) {\n          const selectedProd = selectedId ? getProduct(selectedId) : null;\n          return \u0027\u003cdiv class=\"slot-box\" data-slot-idx=\"\u0027 + idx + \u0027\"\u003e\u0027 +\n            \u0027\u003cdiv class=\"slot-label-row\"\u003e\u0027 +\n              \u0027\u003cspan class=\"slot-title\"\u003eProduct Slot \u0027 + (idx + 1) + \u0027\u003c/span\u003e\u0027 +\n              (selectedProd ? \u0027\u003cbutton type=\"button\" class=\"slot-clear-btn\" data-slot-remove=\"\u0027 + idx + \u0027\"\u003eRemove\u003c/button\u003e\u0027 : \u0027\u0027) +\n            \u0027\u003c/div\u003e\u0027 +\n            \u0027\u003cdiv class=\"slot-input-wrap\"\u003e\u0027 +\n              \u0027\u003cinput type=\"text\" class=\"slot-search-input\" id=\"slot-input-\u0027 + idx + \u0027\" data-slot-input=\"\u0027 + idx + \u0027\" placeholder=\"Search name or brand...\" autocomplete=\"off\" value=\"\u0027 + (selectedProd ? esc(selectedProd.name) : \u0027\u0027) + \u0027\" aria-label=\"Search product for slot \u0027 + (idx + 1) + \u0027\"\u003e\u0027 +\n              \u0027\u003cspan class=\"slot-dropdown-chevron\"\u003e▾\u003c/span\u003e\u0027 +\n              \u0027\u003cdiv class=\"slot-dropdown-menu\" id=\"slot-menu-\u0027 + idx + \u0027\" role=\"listbox\"\u003e\u003c/div\u003e\u0027 +\n            \u0027\u003c/div\u003e\u0027 +\n            (selectedProd\n              ? \u0027\u003cdiv class=\"slot-selected-chip\"\u003e\u0027 +\n                  \u0027\u003cimg src=\"\u0027 + esc(selectedProd.image) + \u0027\" alt=\"\u0027 + esc(selectedProd.name) + \u0027\" onerror=\"this.onerror=null;this.src=\\\u0027\u0027 + FALLBACK_IMG + \u0027\\\u0027;\"\u003e\u0027 +\n                  \u0027\u003cdiv style=\"min-width:0;flex:1;\"\u003e\u0027 +\n                    \u0027\u003cdiv style=\"font-weight:600;color:var(--text-primary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;\"\u003e\u0027 + esc(selectedProd.brand) + \u0027 • \u0027 + esc(selectedProd.categoryLabel) + \u0027\u003c/div\u003e\u0027 +\n                    \u0027\u003cdiv style=\"color:var(--primary-color);font-weight:700;\"\u003e\u0027 + fmtPKR(selectedProd.price) + \u0027\u003c/div\u003e\u0027 +\n                  \u0027\u003c/div\u003e\u0027 +\n                \u0027\u003c/div\u003e\u0027\n              : \u0027\u003cdiv style=\"margin-top:0.6rem;font-size:0.78rem;color:var(--text-muted);\"\u003eNo product selected in this slot.\u003c/div\u003e\u0027) +\n          \u0027\u003c/div\u003e\u0027;\n        }).join(\u0027\u0027);\n\n        function populateMenu(slotIdx, query) {\n          const menu = document.getElementById(\u0027slot-menu-\u0027 + slotIdx);\n          if (!menu) return;\n          const q = (query || \u0027\u0027).trim().toLowerCase();\n          const currentId = slots[slotIdx];\n\n          const matches = catalog.filter(function (p) {\n            if (!q) return true;\n            return (p.name || \u0027\u0027).toLowerCase().indexOf(q) !== -1 ||\n              (p.brand || \u0027\u0027).toLowerCase().indexOf(q) !== -1 ||\n              (p.categoryLabel || \u0027\u0027).toLowerCase().indexOf(q) !== -1;\n          });\n\n          if (!matches.length) {\n            menu.innerHTML = \u0027\u003cdiv style=\"padding:0.75rem;text-align:center;font-size:0.8rem;color:var(--text-muted);\"\u003eNo matching hardware in catalog.\u003c/div\u003e\u0027;\n            return;\n          }\n\n          menu.innerHTML = matches.map(function (p) {\n            const usedInOtherSlot = slots.some(function (sId, sIdx) { return sId === p.id \u0026\u0026 sIdx !== slotIdx; });\n            const isCurrent = currentId === p.id;\n            return \u0027\u003cbutton type=\"button\" class=\"slot-option-btn \u0027 + (isCurrent ? \u0027is-current\u0027 : \u0027\u0027) + \u0027\" data-opt-slot=\"\u0027 + slotIdx + \u0027\" data-opt-id=\"\u0027 + p.id + \u0027\" \u0027 + (usedInOtherSlot ? \u0027disabled\u0027 : \u0027\u0027) + \u0027\u003e\u0027 +\n              \u0027\u003cimg src=\"\u0027 + esc(p.image) + \u0027\" alt=\"\" class=\"slot-option-thumb\" onerror=\"this.onerror=null;this.src=\\\u0027\u0027 + FALLBACK_IMG + \u0027\\\u0027;\"\u003e\u0027 +\n              \u0027\u003cdiv class=\"slot-option-meta\"\u003e\u0027 +\n                \u0027\u003cdiv class=\"slot-option-name\"\u003e\u0027 + esc(p.name) + \u0027\u003c/div\u003e\u0027 +\n                \u0027\u003cdiv class=\"slot-option-sub\"\u003e\u0027 + esc(p.brand) + \u0027 • \u0027 + esc(p.categoryLabel) + \u0027 • \u0027 + fmtPKR(p.price) + (usedInOtherSlot ? \u0027 (Already selected)\u0027 : \u0027\u0027) + \u0027\u003c/div\u003e\u0027 +\n              \u0027\u003c/div\u003e\u0027 +\n            \u0027\u003c/button\u003e\u0027;\n          }).join(\u0027\u0027);\n\n          menu.querySelectorAll(\u0027.slot-option-btn\u0027).forEach(function (optBtn) {\n            optBtn.addEventListener(\u0027click\u0027, function () {\n              const sIdx = Number(optBtn.getAttribute(\u0027data-opt-slot\u0027));\n              const pid = Number(optBtn.getAttribute(\u0027data-opt-id\u0027));\n              setSlotProduct(sIdx, pid);\n            });\n          });\n        }\n\n        function closeAllMenus() {\n          document.querySelectorAll(\u0027.slot-dropdown-menu\u0027).forEach(function (m) {\n            m.classList.remove(\u0027is-open\u0027);\n          });\n        }\n\n        grid.querySelectorAll(\u0027[data-slot-input]\u0027).forEach(function (input) {\n          const slotIdx = Number(input.getAttribute(\u0027data-slot-input\u0027));\n          input.addEventListener(\u0027focus\u0027, function () {\n            closeAllMenus();\n            const menu = document.getElementById(\u0027slot-menu-\u0027 + slotIdx);\n            // When focusing an already-filled slot, show full list so user can switch or type to filter\n            populateMenu(slotIdx, \u0027\u0027);\n            if (menu) menu.classList.add(\u0027is-open\u0027);\n          });\n\n          input.addEventListener(\u0027input\u0027, function () {\n            const menu = document.getElementById(\u0027slot-menu-\u0027 + slotIdx);\n            populateMenu(slotIdx, input.value);\n            if (menu) menu.classList.add(\u0027is-open\u0027);\n          });\n        });\n\n        grid.querySelectorAll(\u0027[data-slot-remove]\u0027).forEach(function (btn) {\n          btn.addEventListener(\u0027click\u0027, function () {\n            const slotIdx = Number(btn.getAttribute(\u0027data-slot-remove\u0027));\n            setSlotProduct(slotIdx, null);\n          });\n        });\n      }\n\n      /* ---------------- CATEGORY-SPECIFIC SPEC PARSER ---------------- */\n      function getCategorySpecSchema(categoryLabel, products) {\n        function extract(prod, regex) {\n          const joined = (Array.isArray(prod.specs) ? prod.specs : []).join(\u0027 | \u0027);\n          const m = joined.match(regex);\n          return m ? (m[1] || m[0]) : null;\n        }\n\n        function parseNum(str) {\n          if (!str) return null;\n          const m = String(str).replace(/,/g, \u0027\u0027).match(/([0-9]+(?:\\.[0-9]+)?)/);\n          return m ? parseFloat(m[1]) : null;\n        }\n\n        if (categoryLabel === \u0027Graphics Cards\u0027) {\n          return [\n            { key: \u0027arch\u0027, label: \u0027GPU Architecture\u0027, dir: \u0027none\u0027, get: function (p) { return extract(p, /([A-Za-z0-9 ]+Architecture)/i); } },\n            { key: \u0027vram\u0027, label: \u0027VRAM\u0027, dir: \u0027higher\u0027, get: function (p) { return extract(p, /(\\d+\\s*GB)\\s*(?:GDDR|HBM|VRAM)/i); }, num: parseNum },\n            { key: \u0027memType\u0027, label: \u0027Memory Type\u0027, dir: \u0027none\u0027, get: function (p) { return extract(p, /(GDDR\\dX?|HBM\\d)/i); } },\n            { key: \u0027bus\u0027, label: \u0027Memory Bus\u0027, dir: \u0027higher\u0027, get: function (p) { return extract(p, /(\\d+-Bit)/i); }, num: parseNum },\n            { key: \u0027boost\u0027, label: \u0027Boost Clock\u0027, dir: \u0027higher\u0027, get: function (p) { return extract(p, /Boost[:\\s]+([0-9.]+\\s*[MG]Hz)/i); }, num: parseNum },\n            { key: \u0027tdp\u0027, label: \u0027TDP (Lower is More Efficient)\u0027, dir: \u0027lower\u0027, get: function (p) { return extract(p, /(\\d+\\s*W)\\s*TDP/i); }, num: parseNum },\n            { key: \u0027iface\u0027, label: \u0027Interface\u0027, dir: \u0027none\u0027, get: function (p) { return extract(p, /(PCIe\\s*[0-9.]+\\s*x\\d+)/i); } }\n          ];\n        }\n\n        if (categoryLabel === \u0027Processors\u0027) {\n          return [\n            { key: \u0027socket\u0027, label: \u0027Socket\u0027, dir: \u0027none\u0027, get: function (p) { return extract(p, /(AM\\d|LGA\\s*\\d+)\\s*Socket/i); } },\n            { key: \u0027cores\u0027, label: \u0027Cores\u0027, dir: \u0027higher\u0027, get: function (p) { return extract(p, /(\\d+\\s*Cores?)/i); }, num: parseNum },\n            { key: \u0027threads\u0027, label: \u0027Threads\u0027, dir: \u0027higher\u0027, get: function (p) { return extract(p, /(\\d+\\s*Threads?)/i); }, num: parseNum },\n            { key: \u0027base\u0027, label: \u0027Base Clock\u0027, dir: \u0027higher\u0027, get: function (p) { return extract(p, /Base[:\\s]+([0-9.]+\\s*GHz)/i); }, num: parseNum },\n            { key: \u0027boost\u0027, label: \u0027Max Boost Clock\u0027, dir: \u0027higher\u0027, get: function (p) { return extract(p, /([0-9.]+\\s*GHz)\\s*(?:Max\\s*)?Boost/i); }, num: parseNum },\n            { key: \u0027cache\u0027, label: \u0027Cache\u0027, dir: \u0027higher\u0027, get: function (p) { return extract(p, /(\\d+\\s*MB[^|]*Cache)/i); }, num: parseNum },\n            { key: \u0027tdp\u0027, label: \u0027TDP (Lower Power Draw)\u0027, dir: \u0027lower\u0027, get: function (p) { return extract(p, /(\\d+\\s*W)\\s*TDP/i); }, num: parseNum }\n          ];\n        }\n\n        if (categoryLabel === \u0027Motherboards\u0027) {\n          return [\n            { key: \u0027socket\u0027, label: \u0027Socket\u0027, dir: \u0027none\u0027, get: function (p) { return extract(p, /(AM\\d|LGA\\s*\\d+)/i); } },\n            { key: \u0027chipset\u0027, label: \u0027Chipset\u0027, dir: \u0027none\u0027, get: function (p) { return extract(p, /([A-Z]\\d{3}[A-Z]?)\\s*Chipset/i); } },\n            { key: \u0027form\u0027, label: \u0027Form Factor\u0027, dir: \u0027none\u0027, get: function (p) { return extract(p, /(E-ATX|ATX|Micro-ATX|Mini-ITX)/i); } },\n            { key: \u0027ramType\u0027, label: \u0027RAM Type\u0027, dir: \u0027none\u0027, get: function (p) { return extract(p, /(DDR\\d)/i); } },\n            { key: \u0027ramSlots\u0027, label: \u0027RAM Slots\u0027, dir: \u0027higher\u0027, get: function (p) { return extract(p, /(\\d+\\s*(?:x\\s*)?DIMM)/i); }, num: parseNum }\n          ];\n        }\n\n        if (categoryLabel === \u0027RAM\u0027) {\n          return [\n            { key: \u0027type\u0027, label: \u0027Memory Type\u0027, dir: \u0027none\u0027, get: function (p) { return extract(p, /(DDR\\d)/i); } },\n            { key: \u0027cap\u0027, label: \u0027Capacity\u0027, dir: \u0027higher\u0027, get: function (p) { return extract(p, /(\\d+\\s*GB)/i); }, num: parseNum },\n            { key: \u0027speed\u0027, label: \u0027Speed\u0027, dir: \u0027higher\u0027, get: function (p) { return extract(p, /(\\d{4,5}\\s*MT\\/s|\\d{4,5}\\s*MHz)/i); }, num: parseNum },\n            { key: \u0027lat\u0027, label: \u0027CAS Latency (Lower is Faster)\u0027, dir: \u0027lower\u0027, get: function (p) { return extract(p, /(CL\\d+)/i); }, num: parseNum }\n          ];\n        }\n\n        // Generic fallback for identical non-core categories (e.g. Storage, Cooling, PSU)\n        const maxSpecs = Math.max.apply(null, products.map(function (p) { return (p.specs || []).length; }));\n        const rows = [];\n        for (let i = 0; i \u003c maxSpecs; i++) {\n          (function (specIndex) {\n            rows.push({\n              key: \u0027spec-\u0027 + specIndex,\n              label: \u0027Specification \u0027 + (specIndex + 1),\n              dir: \u0027none\u0027,\n              get: function (p) { return (p.specs \u0026\u0026 p.specs[specIndex]) ? p.specs[specIndex] : null; }\n            });\n          })(i);\n        }\n        return rows;\n      }\n\n      /* ---------------- DIFFERENCE \u0026 BETTER EVALUATOR ---------------- */\n      function evaluateRow(values, dir, numericValues) {\n        const nonNull = values.filter(function (v) { return v !== null \u0026\u0026 v !== undefined \u0026\u0026 v !== \u0027\u0027; });\n        if (nonNull.length \u003c= 1) {\n          return { allSame: false, differs: false, bestIndices: [] };\n        }\n        const normalized = values.map(function (v) { return v === null || v === undefined ? \u0027\u0027 : String(v).trim().toLowerCase(); });\n        const unique = Array.from(new Set(normalized.filter(Boolean)));\n        const allSame = unique.length \u003c= 1 \u0026\u0026 nonNull.length === values.length;\n        const differs = !allSame;\n\n        let bestIndices = [];\n        if (differs \u0026\u0026 (dir === \u0027higher\u0027 || dir === \u0027lower\u0027) \u0026\u0026 Array.isArray(numericValues)) {\n          const validNums = numericValues.filter(function (n) { return typeof n === \u0027number\u0027 \u0026\u0026 !isNaN(n); });\n          if (validNums.length \u003e= 2) {\n            const target = dir === \u0027higher\u0027 ? Math.max.apply(null, validNums) : Math.min.apply(null, validNums);\n            const allEqualNum = validNums.every(function (n) { return n === target; });\n            if (!allEqualNum) {\n              numericValues.forEach(function (n, i) {\n                if (n === target) bestIndices.push(i);\n              });\n            }\n          }\n        }\n        return { allSame: allSame, differs: differs, bestIndices: bestIndices };\n      }\n\n      /* ---------------- COMPARISON TABLE RENDERER ---------------- */\n      function renderComparisonTable() {\n        const area = document.getElementById(\u0027compare-table-area\u0027);\n        const heading = document.getElementById(\u0027compare-count-heading\u0027);\n        const addAnotherBtn = document.getElementById(\u0027add-another-btn\u0027);\n\n        const selectedProducts = getSelectedIds().map(getProduct).filter(Boolean);\n\n        if (heading) {\n          heading.textContent = \u0027Selected for Comparison (\u0027 + selectedProducts.length + \u0027/\u0027 + MAX_COMPARE + \u0027)\u0027;\n        }\n        if (addAnotherBtn) {\n          addAnotherBtn.style.display = selectedProducts.length \u003c MAX_COMPARE ? \u0027inline-flex\u0027 : \u0027none\u0027;\n        }\n\n        if (!area) return;\n\n        if (selectedProducts.length === 0) {\n          area.innerHTML =\n            \u0027\u003cdiv class=\"compare-empty-state\"\u003e\u0027 +\n              \u0027\u003ch3\u003eNo Hardware Selected for Comparison\u003c/h3\u003e\u0027 +\n              \u0027\u003cp\u003eChoose up to three products using the searchable dropdowns above or the product cards below to compare PKR prices, ratings, availability, and specifications side by side.\u003c/p\u003e\u0027 +\n              \u0027\u003cdiv class=\"compare-empty-actions\"\u003e\u0027 +\n                \u0027\u003cbutton type=\"button\" class=\"btn btn-primary btn-sm\" id=\"empty-quick-pair-btn\"\u003eQuick Compare: RTX 4080 Super vs Ryzen 7 7800X3D\u003c/button\u003e\u0027 +\n                \u0027\u003ca href=\"components.html\" class=\"btn btn-outline btn-sm\"\u003eBrowse Components Catalog\u003c/a\u003e\u0027 +\n              \u0027\u003c/div\u003e\u0027 +\n            \u0027\u003c/div\u003e\u0027;\n\n          const quickBtn = document.getElementById(\u0027empty-quick-pair-btn\u0027);\n          if (quickBtn) {\n            quickBtn.addEventListener(\u0027click\u0027, function () {\n              const p1 = getProduct(1);\n              const p2 = getProduct(2);\n              if (p1 \u0026\u0026 p2) {\n                slots = [1, 2, null];\n                saveSlots();\n                renderAll();\n              }\n            });\n          }\n          return;\n        }\n\n        const categories = Array.from(new Set(selectedProducts.map(function (p) { return p.categoryLabel || p.category; })));\n        const isSameCategory = categories.length === 1;\n\n        const mixedNoticeHtml = (!isSameCategory \u0026\u0026 selectedProducts.length \u003e 1)\n          ? \u0027\u003cdiv class=\"mixed-category-notice\"\u003e\u0027 +\n              \u0027\u003cstrong\u003eCross-Category Selection Detected (\u0027 + categories.map(esc).join(\u0027 vs. \u0027) + \u0027):\u003c/strong\u003e \u0027 +\n              \u0027Because these items belong to different hardware categories, unrelated technical specifications are not ranked against each other. Shared attributes (PKR price, rating, availability) are directly compared, while each component\\\u0027s native specifications are listed cleanly per column.\u0027 +\n            \u0027\u003c/div\u003e\u0027\n          : \u0027\u0027;\n\n        const headerColsHtml = selectedProducts.map(function (p) {\n          const detailUrl = \u0027product-detail.html?id=\u0027 + p.id;\n          return \u0027\u003cth\u003e\u0027 +\n            \u0027\u003cdiv class=\"compare-product-head\"\u003e\u0027 +\n              \u0027\u003ca href=\"\u0027 + detailUrl + \u0027\" class=\"compare-head-img-wrap compare-detail-link\" data-pid=\"\u0027 + p.id + \u0027\"\u003e\u0027 +\n                \u0027\u003cimg src=\"\u0027 + esc(p.image) + \u0027\" alt=\"\u0027 + esc(p.name) + \u0027\" class=\"compare-head-img\" onerror=\"this.onerror=null;this.src=\\\u0027\u0027 + FALLBACK_IMG + \u0027\\\u0027;\"\u003e\u0027 +\n              \u0027\u003c/a\u003e\u0027 +\n              \u0027\u003cdiv\u003e\u0027 +\n                \u0027\u003cspan class=\"catalog-category-pill\" style=\"display:inline-block;font-size:0.7rem;font-weight:700;padding:0.15rem 0.5rem;border-radius:var(--radius-full);background:var(--bg-tertiary);color:var(--text-secondary);margin-bottom:0.35rem;\"\u003e\u0027 + esc(p.categoryLabel) + \u0027\u003c/span\u003e\u0027 +\n                \u0027\u003cdiv\u003e\u003ca href=\"\u0027 + detailUrl + \u0027\" class=\"compare-head-title compare-detail-link\" data-pid=\"\u0027 + p.id + \u0027\"\u003e\u0027 + esc(p.name) + \u0027\u003c/a\u003e\u003c/div\u003e\u0027 +\n              \u0027\u003c/div\u003e\u0027 +\n              \u0027\u003cdiv class=\"compare-head-btns\"\u003e\u0027 +\n                \u0027\u003cbutton type=\"button\" class=\"btn btn-primary btn-sm\" data-cmp-add-cart=\"\u0027 + p.id + \u0027\"\u003eAdd to Cart\u003c/button\u003e\u0027 +\n                \u0027\u003cbutton type=\"button\" class=\"btn btn-outline btn-sm\" data-cmp-remove=\"\u0027 + p.id + \u0027\"\u003eRemove\u003c/button\u003e\u0027 +\n              \u0027\u003c/div\u003e\u0027 +\n            \u0027\u003c/div\u003e\u0027 +\n          \u0027\u003c/th\u003e\u0027;\n        }).join(\u0027\u0027);\n\n        function buildComparisonRow(rowLabel, displayValues, evalResult, betterText) {\n          const rowClass = evalResult.allSame\n            ? \u0027compare-row-same\u0027\n            : (evalResult.differs ? \u0027compare-row-differs\u0027 : \u0027\u0027);\n          const statusBadge = selectedProducts.length \u003e 1\n            ? (evalResult.allSame\n                ? \u0027\u003cspan class=\"compare-row-status pill-same\"\u003eIdentical\u003c/span\u003e\u0027\n                : \u0027\u003cspan class=\"compare-row-status pill-differs\"\u003eDiffers\u003c/span\u003e\u0027)\n            : \u0027\u0027;\n\n          const cellsHtml = displayValues.map(function (valHtml, idx) {\n            const isBest = evalResult.bestIndices.indexOf(idx) !== -1;\n            const cellClass = isBest\n              ? \u0027compare-cell-best\u0027\n              : (evalResult.differs \u0026\u0026 evalResult.bestIndices.length === 0 ? \u0027compare-cell-diff\u0027 : \u0027\u0027);\n            const indicatorHtml = isBest\n              ? \u0027\u003cdiv class=\"compare-indicator pill-better\"\u003e\u0027 + esc(betterText || \u0027★ Better\u0027) + \u0027\u003c/div\u003e\u0027\n              : \u0027\u0027;\n            return \u0027\u003ctd class=\"\u0027 + cellClass + \u0027\"\u003e\u0027 +\n              \u0027\u003cdiv class=\"compare-val-main\"\u003e\u0027 + valHtml + \u0027\u003c/div\u003e\u0027 +\n              indicatorHtml +\n            \u0027\u003c/td\u003e\u0027;\n          }).join(\u0027\u0027);\n\n          return \u0027\u003ctr class=\"\u0027 + rowClass + \u0027\"\u003e\u0027 +\n            \u0027\u003cth scope=\"row\" class=\"compare-attr-col\"\u003e\u0027 +\n              \u0027\u003cdiv\u003e\u0027 + esc(rowLabel) + \u0027\u003c/div\u003e\u0027 +\n              statusBadge +\n            \u0027\u003c/th\u003e\u0027 +\n            cellsHtml +\n          \u0027\u003c/tr\u003e\u0027;\n        }\n\n        // Standard Shared Attribute Rows\n        const brandVals = selectedProducts.map(function (p) { return p.brand; });\n        const brandEval = evaluateRow(brandVals, \u0027none\u0027);\n\n        const catVals = selectedProducts.map(function (p) { return p.categoryLabel || p.category; });\n        const catEval = evaluateRow(catVals, \u0027none\u0027);\n\n        const priceNums = selectedProducts.map(function (p) { return Number(p.price); });\n        const priceDisplays = selectedProducts.map(function (p) { return esc(fmtPKR(p.price)); });\n        const priceEval = evaluateRow(priceNums, \u0027lower\u0027, priceNums);\n\n        const savingsNums = selectedProducts.map(function (p) {\n          return (p.originalPrice \u0026\u0026 p.originalPrice \u003e p.price) ? (p.originalPrice - p.price) : 0;\n        });\n        const savingsDisplays = selectedProducts.map(function (p, i) {\n          return savingsNums[i] \u003e 0\n            ? esc(fmtPKR(savingsNums[i])) + \u0027 \u003cspan class=\"text-muted\" style=\"font-size:0.78rem;font-weight:400;\"\u003e(Orig: \u0027 + esc(fmtPKR(p.originalPrice)) + \u0027)\u003c/span\u003e\u0027\n            : \u0027\u003cspan class=\"text-muted\"\u003eNo discount listed\u003c/span\u003e\u0027;\n        });\n        const savingsEval = evaluateRow(savingsNums, \u0027higher\u0027, savingsNums);\n\n        const ratingNums = selectedProducts.map(function (p) { return Number(p.rating); });\n        const ratingDisplays = selectedProducts.map(function (p) {\n          return \u0027\u003cspan style=\"color:#F59E0B;\"\u003e\u0027 + renderStars(p.rating) + \u0027\u003c/span\u003e \u0027 +\n            Number(p.rating).toFixed(1) + \u0027 / 5.0 \u0027 +\n            \u0027\u003cspan class=\"text-muted\" style=\"font-size:0.78rem;font-weight:400;\"\u003e(\u0027 + (p.reviewsCount || 0) + \u0027 reviews)\u003c/span\u003e\u0027;\n        });\n        const ratingEval = evaluateRow(ratingNums, \u0027higher\u0027, ratingNums);\n\n        const stockNums = selectedProducts.map(function (p) { return p.inStock ? 1 : 0; });\n        const stockDisplays = selectedProducts.map(function (p) {\n          const badgeCls = p.inStock ? \u0027badge-stock\u0027 : \u0027badge-sale\u0027;\n          const unitsTxt = p.inStock \u0026\u0026 p.stockCount ? \u0027 (\u0027 + p.stockCount + \u0027 units)\u0027 : \u0027\u0027;\n          return \u0027\u003cspan class=\"badge \u0027 + badgeCls + \u0027\"\u003e\u0027 + (p.inStock ? \u0027In Stock\u0027 : \u0027Out of Stock\u0027) + \u0027\u003c/span\u003e\u0027 +\n            \u0027\u003cspan class=\"text-muted\" style=\"font-size:0.8rem;font-weight:500;\"\u003e\u0027 + esc(unitsTxt) + \u0027\u003c/span\u003e\u0027;\n        });\n        const stockEval = evaluateRow(selectedProducts.map(function (p) { return (p.inStock ? \u0027In\u0027 : \u0027Out\u0027) + \u0027-\u0027 + (p.stockCount || 0); }), \u0027higher\u0027, stockNums);\n\n        const skuVals = selectedProducts.map(function (p) { return p.sku || \u0027Not specified\u0027; });\n        const skuEval = evaluateRow(skuVals, \u0027none\u0027);\n\n        let techSpecRowsHtml = \u0027\u0027;\n        if (isSameCategory) {\n          const schema = getCategorySpecSchema(categories[0], selectedProducts);\n          techSpecRowsHtml = schema.map(function (specDef) {\n            const rawVals = selectedProducts.map(function (p) { return specDef.get(p); });\n            const numVals = specDef.num ? rawVals.map(specDef.num) : null;\n            const evalRes = evaluateRow(rawVals, specDef.dir, numVals);\n            const dispVals = rawVals.map(function (v) {\n              return v ? esc(v) : \u0027\u003cspan class=\"text-muted\" style=\"font-weight:400;\"\u003eNot specified in catalog\u003c/span\u003e\u0027;\n            });\n            const betterLabel = specDef.dir === \u0027lower\u0027 ? \u0027↓ Lower / More Efficient\u0027 : \u0027↑ Higher Spec\u0027;\n            return buildComparisonRow(specDef.label, dispVals, evalRes, betterLabel);\n          }).join(\u0027\u0027);\n        } else {\n          const nativeCells = selectedProducts.map(function (p) {\n            const specs = Array.isArray(p.specs) ? p.specs : [];\n            if (!specs.length) {\n              return \u0027\u003ctd\u003e\u003cspan class=\"text-muted\"\u003eNo specifications listed\u003c/span\u003e\u003c/td\u003e\u0027;\n            }\n            return \u0027\u003ctd\u003e\u003cdiv class=\"native-specs-list\"\u003e\u0027 +\n              specs.map(function (s) { return \u0027\u003cdiv class=\"native-spec-chip\"\u003e\u0027 + esc(s) + \u0027\u003c/div\u003e\u0027; }).join(\u0027\u0027) +\n            \u0027\u003c/div\u003e\u003c/td\u003e\u0027;\n          }).join(\u0027\u0027);\n\n          techSpecRowsHtml = \u0027\u003ctr class=\"compare-row-differs\"\u003e\u0027 +\n            \u0027\u003cth scope=\"row\" class=\"compare-attr-col\"\u003e\u0027 +\n              \u0027\u003cdiv\u003eNative Technical Specifications\u003c/div\u003e\u0027 +\n              \u0027\u003cspan class=\"compare-row-status pill-differs\"\u003eCategory-Specific\u003c/span\u003e\u0027 +\n            \u0027\u003c/th\u003e\u0027 +\n            nativeCells +\n          \u0027\u003c/tr\u003e\u0027;\n        }\n\n        area.innerHTML =\n          mixedNoticeHtml +\n          \u0027\u003cdiv class=\"compare-table-scroll\"\u003e\u0027 +\n            \u0027\u003ctable class=\"compare-table\"\u003e\u0027 +\n              \u0027\u003cthead\u003e\u0027 +\n                \u0027\u003ctr\u003e\u0027 +\n                  \u0027\u003cth class=\"compare-attr-col\"\u003eAttribute\u003c/th\u003e\u0027 +\n                  headerColsHtml +\n                \u0027\u003c/tr\u003e\u0027 +\n              \u0027\u003c/thead\u003e\u0027 +\n              \u0027\u003ctbody\u003e\u0027 +\n                buildComparisonRow(\u0027Brand\u0027, brandVals.map(esc), brandEval) +\n                buildComparisonRow(\u0027Category\u0027, catVals.map(esc), catEval) +\n                buildComparisonRow(\u0027Price (PKR)\u0027, priceDisplays, priceEval, \u0027↓ Lowest Price\u0027) +\n                buildComparisonRow(\u0027Discount Savings\u0027, savingsDisplays, savingsEval, \u0027↑ Biggest Savings\u0027) +\n                buildComparisonRow(\u0027Customer Rating\u0027, ratingDisplays, ratingEval, \u0027↑ Highest Rated\u0027) +\n                buildComparisonRow(\u0027Availability\u0027, stockDisplays, stockEval, \u0027✓ In Stock\u0027) +\n                buildComparisonRow(\u0027Catalog SKU\u0027, skuVals.map(esc), skuEval) +\n                techSpecRowsHtml +\n              \u0027\u003c/tbody\u003e\u0027 +\n            \u0027\u003c/table\u003e\u0027 +\n          \u0027\u003c/div\u003e\u0027;\n\n        area.querySelectorAll(\u0027[data-cmp-add-cart]\u0027).forEach(function (btn) {\n          btn.addEventListener(\u0027click\u0027, function () {\n            const pid = Number(btn.getAttribute(\u0027data-cmp-add-cart\u0027));\n            if (typeof window.addToCart === \u0027function\u0027) window.addToCart(pid, 1);\n          });\n        });\n\n        area.querySelectorAll(\u0027[data-cmp-remove]\u0027).forEach(function (btn) {\n          btn.addEventListener(\u0027click\u0027, function () {\n            removeProductById(Number(btn.getAttribute(\u0027data-cmp-remove\u0027)));\n          });\n        });\n\n        area.querySelectorAll(\u0027.compare-detail-link\u0027).forEach(function (link) {\n          link.addEventListener(\u0027click\u0027, function () {\n            try {\n              localStorage.setItem(SELECTED_PRODUCT_KEY, String(link.getAttribute(\u0027data-pid\u0027)));\n            } catch (e) {\n              /* ignore storage errors */\n            }\n          });\n        });\n      }\n\n      /* ---------------- METHOD B: SELECTABLE PRODUCT CARDS ---------------- */\n      function renderPickerPills() {\n        const pillsEl = document.getElementById(\u0027picker-category-pills\u0027);\n        if (!pillsEl) return;\n\n        const defs = [\n          { id: \u0027all\u0027, label: \u0027All Products\u0027 },\n          { id: \u0027components\u0027, label: \u0027PC Components\u0027 },\n          { id: \u0027peripherals\u0027, label: \u0027Peripherals\u0027 },\n          { id: \u0027displays\u0027, label: \u0027Displays\u0027 }\n        ];\n\n        pillsEl.innerHTML = defs.map(function (d) {\n          return \u0027\u003cbutton type=\"button\" class=\"filter-pill \u0027 + (pickerCategory === d.id ? \u0027active\u0027 : \u0027\u0027) + \u0027\" data-picker-cat=\"\u0027 + d.id + \u0027\"\u003e\u0027 + esc(d.label) + \u0027\u003c/button\u003e\u0027;\n        }).join(\u0027\u0027);\n\n        pillsEl.querySelectorAll(\u0027[data-picker-cat]\u0027).forEach(function (btn) {\n          btn.addEventListener(\u0027click\u0027, function () {\n            pickerCategory = btn.getAttribute(\u0027data-picker-cat\u0027);\n            renderPickerPills();\n            renderPickerCards();\n          });\n        });\n      }\n\n      function renderPickerCards() {\n        const grid = document.getElementById(\u0027picker-cards-grid\u0027);\n        if (!grid) return;\n\n        const items = pickerCategory === \u0027all\u0027\n          ? catalog\n          : catalog.filter(function (p) { return p.category === pickerCategory; });\n\n        const selectedIds = getSelectedIds();\n\n        grid.innerHTML = items.map(function (p) {\n          const slotIdx = slots.indexOf(p.id);\n          const isSelected = slotIdx !== -1;\n          const isFull = selectedIds.length \u003e= MAX_COMPARE \u0026\u0026 !isSelected;\n\n          return \u0027\u003carticle class=\"product-card picker-card card-hover \u0027 + (isSelected ? \u0027is-selected\u0027 : \u0027\u0027) + \u0027\"\u003e\u0027 +\n            \u0027\u003cdiv class=\"product-thumb-wrapper\"\u003e\u0027 +\n              (p.badge ? \u0027\u003cspan class=\"badge badge-\u0027 + esc(p.badgeType || \u0027sale\u0027) + \u0027 product-badge-tag\"\u003e\u0027 + esc(p.badge) + \u0027\u003c/span\u003e\u0027 : \u0027\u0027) +\n              \u0027\u003cimg src=\"\u0027 + esc(p.image) + \u0027\" alt=\"\u0027 + esc(p.name) + \u0027\" class=\"product-img\" loading=\"lazy\" onerror=\"this.onerror=null;this.src=\\\u0027\u0027 + FALLBACK_IMG + \u0027\\\u0027;\"\u003e\u0027 +\n            \u0027\u003c/div\u003e\u0027 +\n            \u0027\u003cdiv class=\"product-body\"\u003e\u0027 +\n              \u0027\u003cdiv style=\"display:flex;justify-content:space-between;align-items:center;gap:0.4rem;margin-bottom:0.3rem;\"\u003e\u0027 +\n                \u0027\u003cspan class=\"product-brand\" style=\"margin-bottom:0;\"\u003e\u0027 + esc(p.brand) + \u0027\u003c/span\u003e\u0027 +\n                \u0027\u003cspan class=\"badge\" style=\"background:var(--bg-tertiary);color:var(--text-secondary);font-size:0.68rem;\"\u003e\u0027 + esc(p.categoryLabel) + \u0027\u003c/span\u003e\u0027 +\n              \u0027\u003c/div\u003e\u0027 +\n              \u0027\u003ch3 class=\"product-title\" title=\"\u0027 + esc(p.name) + \u0027\"\u003e\u0027 + esc(p.name) + \u0027\u003c/h3\u003e\u0027 +\n              \u0027\u003cdiv class=\"product-card-footer\" style=\"flex-direction:column;align-items:stretch;gap:0.6rem;\"\u003e\u0027 +\n                \u0027\u003cdiv class=\"product-price-box\"\u003e\u0027 +\n                  \u0027\u003cspan class=\"product-price-current\"\u003e\u0027 + fmtPKR(p.price) + \u0027\u003c/span\u003e\u0027 +\n                \u0027\u003c/div\u003e\u0027 +\n                \u0027\u003cbutton type=\"button\" class=\"btn \u0027 + (isSelected ? \u0027btn-outline\u0027 : \u0027btn-primary\u0027) + \u0027 btn-sm btn-block\" data-card-compare-id=\"\u0027 + p.id + \u0027\" \u0027 + (isFull ? \u0027title=\"Maximum 3 products reached\"\u0027 : \u0027\u0027) + \u0027\u003e\u0027 +\n                  (isSelected ? \u0027✓ In Slot \u0027 + (slotIdx + 1) + \u0027 (Remove)\u0027 : \u0027+ Add to Compare\u0027) +\n                \u0027\u003c/button\u003e\u0027 +\n              \u0027\u003c/div\u003e\u0027 +\n            \u0027\u003c/div\u003e\u0027 +\n          \u0027\u003c/article\u003e\u0027;\n        }).join(\u0027\u0027);\n\n        grid.querySelectorAll(\u0027[data-card-compare-id]\u0027).forEach(function (btn) {\n          btn.addEventListener(\u0027click\u0027, function () {\n            const pid = Number(btn.getAttribute(\u0027data-card-compare-id\u0027));\n            if (slots.indexOf(pid) !== -1) {\n              removeProductById(pid);\n            } else {\n              addProductToFirstOpenSlot(pid);\n            }\n          });\n        });\n      }\n\n      function renderAll() {\n        renderSlots();\n        renderComparisonTable();\n        renderPickerCards();\n      }\n\n      document.addEventListener(\u0027DOMContentLoaded\u0027, function () {\n        loadInitialSlots();\n        renderPickerPills();\n        renderAll();\n\n        const slotsClearBtn = document.getElementById(\u0027slots-clear-all-btn\u0027);\n        const wsClearBtn = document.getElementById(\u0027workspace-clear-all-btn\u0027);\n        if (slotsClearBtn) slotsClearBtn.addEventListener(\u0027click\u0027, clearAll);\n        if (wsClearBtn) wsClearBtn.addEventListener(\u0027click\u0027, clearAll);\n\n        const addAnotherBtn = document.getElementById(\u0027add-another-btn\u0027);\n        if (addAnotherBtn) {\n          addAnotherBtn.addEventListener(\u0027click\u0027, function () {\n            const emptyIdx = slots.indexOf(null);\n            if (emptyIdx === -1) return;\n            const inputEl = document.getElementById(\u0027slot-input-\u0027 + emptyIdx);\n            if (inputEl) {\n              inputEl.scrollIntoView({ behavior: \u0027smooth\u0027, block: \u0027center\u0027 });\n              setTimeout(function () { inputEl.focus(); }, 250);\n            }\n          });\n        }\n\n        // Close slot dropdowns when clicking outside or pressing Escape\n        document.addEventListener(\u0027click\u0027, function (e) {\n          if (!e.target.closest(\u0027.slot-input-wrap\u0027)) {\n            document.querySelectorAll(\u0027.slot-dropdown-menu\u0027).forEach(function (m) {\n              m.classList.remove(\u0027is-open\u0027);\n            });\n          }\n        });\n\n        document.addEventListener(\u0027keydown\u0027, function (e) {\n          if (e.key === \u0027Escape\u0027) {\n            document.querySelectorAll(\u0027.slot-dropdown-menu\u0027).forEach(function (m) {\n              m.classList.remove(\u0027is-open\u0027);\n            });\n          }\n        });\n      });\n    })();\n  \u003c/script\u003e\n\u003c/body\u003e\n\u003c/html\u003e\n","Overwrite":true,"Path":"C:\\Users\\Nadeem Iqbal\\Downloads\\TechVault-Website\\TechVault-Website\\pages\\compare.html"}`

<details><summary>Step 55 (GENERIC) Details</summary>

``````
Created At: 2026-11-30T16:37:44+05:00
Completed At: 2026-11-30T16:37:47+05:00
Created At: 2026-11-30T16:37:44+05:00
Completed At: 2026-11-30T16:37:47+05:00
Created file.
``````
</details>

### Assistant Turn [Step 56 | 2026-11-30T11:37:47Z]

**Tool Calls:**
- `update_steps`: `{"steps":[{"status":"done","title":"Build and verify components catalog page"},{"status":"done","title":"Build and verify product detail page"},{"status":"done","title":"Build hardware comparison page"},{"status":"in_progress","title":"Run static and integrity verification checks"}]}`
- `run_command`: `{"CommandLine":"$root = \"C:\\Users\\Nadeem Iqbal\\Downloads\\TechVault-Website\\TechVault-Website\"\n$styleCss = Get-Content (Join-Path $root \"css\\style.css\") -Raw\n$definedVars = [regex]::Matches($styleCss, \u0027--[a-zA-Z0-9-]+(?=\\s*:)\u0027) | ForEach-Object { $_.Value } | Sort-Object -Unique\n\nWrite-Output \"=== PROTECTED FILES CHECK ===\"\n$allFiles = Get-ChildItem -Recurse -File $root | Where-Object { $_.FullName -notmatch \u0027\\\\docs\\\\\u0027 }\n$allFiles | Sort-Object LastWriteTime -Descending | Select-Object -First 10 Name, Length, LastWriteTime\n\n$assigned = @(\"pages\\components.html\", \"pages\\product-detail.html\", \"pages\\compare.html\")\nforeach ($rel in $assigned) {\n  $path = Join-Path $root $rel\n  $html = Get-Content $path -Raw\n  Write-Output \"`n=== CHECKING $rel ===\"\n  $styleCount = ([regex]::Matches($html, \u0027\u003cstyle\\b\u0027)).Count\n  $scriptBlocks = [regex]::Matches($html, \u0027\u003cscript\\b[^\u003e]*\u003e([\\s\\S]*?)\u003c/script\u003e\u0027)\n  $inlineScripts = $scriptBlocks | Where-Object { $_.Groups[0].Value -notmatch \u0027\\bsrc=\u0027 }\n  $hasMainId = $html -match \u0027\u003cmain\\s+id=\"page-content\"\u003e\u0027\n  $hasMain2Ref = $html -match \u0027main_2\\.js\u0027\n  $hasPagesCssBeforeStyle = ($html.IndexOf(\u0027../css/pages.css\u0027) -lt $html.IndexOf(\u0027\u003cstyle\u003e\u0027))\n  $hasMainJsBeforeScript = ($html.IndexOf(\u0027../js/main.js\u0027) -lt $html.LastIndexOf(\u0027\u003cscript\u003e\u0027))\n  $hasShell = ($html -match \u0027\u003cheader class=\"site-header\"\u003e\u0027 -and $html -match \u0027id=\"cart-drawer-overlay\"\u0027 -and $html -match \u0027id=\"search-modal-overlay\"\u0027 -and $html -match \u0027\u003cfooter class=\"site-footer\"\u003e\u0027)\n\n  # Check var(--...) in inline \u003cstyle\u003e\n  $styleMatch = [regex]::Match($html, \u0027\u003cstyle\u003e([\\s\\S]*?)\u003c/style\u003e\u0027)\n  $usedVars = [regex]::Matches($styleMatch.Groups[1].Value, \u0027var\\((--[a-zA-Z0-9-]+)\\)\u0027) | ForEach-Object { $_.Groups[1].Value } | Sort-Object -Unique\n  $unknownVars = $usedVars | Where-Object { $_ -notin $definedVars }\n\n  # Check local relative links (excluding query/hash and external http/data)\n  $links = [regex]::Matches($html, \u0027(?:href|src)=\"([^\"]+)\"\u0027) | ForEach-Object { $_.Groups[1].Value } | Where-Object { $_ -notmatch \u0027^(https?:|data:|tel:|mailto:|#)\u0027 }\n  $brokenLinks = @()\n  foreach ($lnk in $links) {\n    $clean = ($lnk -split \u0027[?#]\u0027)[0]\n    if (-not $clean) { continue }\n    $resolved = [System.IO.Path]::GetFullPath((Join-Path (Split-Path $path) $clean))\n    if (-not (Test-Path $resolved)) { $brokenLinks += $lnk }\n  }\n\n  Write-Output \"styleBlocks=$styleCount (after pages.css=$hasPagesCssBeforeStyle)\"\n  Write-Output \"inlineScripts=$($inlineScripts.Count) (after main.js=$hasMainJsBeforeScript)\"\n  Write-Output \"hasMainId=$hasMainId hasShell=$hasShell hasMain2Ref=$hasMain2Ref\"\n  Write-Output \"unknownCssVars=$($unknownVars -join \u0027, \u0027)\"\n  Write-Output \"brokenLinks=$($brokenLinks -join \u0027, \u0027)\"\n}","WaitMsBeforeAsync":10000,"toolSummary":"Run static structure and integrity checks"}`

<details><summary>Step 57 (GENERIC) Details</summary>

``````
Created At: 2026-11-30T16:37:55+05:00
Completed At: 2026-11-30T16:37:59+05:00
Created At: 2026-11-30T16:37:55+05:00
Completed At: 2026-11-30T16:37:59+05:00
OK
``````
</details>

<details><summary>Step 58 (GENERIC) Details</summary>

``````
Created At: 2026-11-30T16:37:59+05:00
Completed At: 2026-11-30T16:38:09+05:00
Created At: 2026-11-30T16:37:59+05:00
Completed At: 2026-11-30T16:38:09+05:00
Command exited with code 0.

Command output:
=== PROTECTED FILES CHECK ===

Name                Length LastWriteTime        
----                ------ -------------        
compare.html         60583 11/30/2026 4:37:47 PM
product-detail.html  54849 11/30/2026 4:14:45 PM
components.html      58618 11/30/2026 4:12:30 PM
wishlist.html        10450 11/30/2026 4:05:19 PM
warranty.html        10450 11/30/2026 4:05:19 PM
products.html        10450 11/30/2026 4:05:19 PM
processors.html       4041 11/30/2026 4:05:19 PM
peripherals.html      4058 11/30/2026 4:05:19 PM
pc-builder.html       4077 11/30/2026 4:05:19 PM
orders.html          10450 11/30/2026 4:05:19 PM

=== CHECKING pages\components.html ===
styleBlocks=1 (after pages.css=True)
inlineScripts=0 (after main.js=True)
hasMainId=True hasShell=True hasMain2Ref=False
unknownCssVars=
brokenLinks=' + detailUrl + ', ' + esc(product.image) + ', ' + detailUrl + ', ' + detailUrl + '

=== CHECKING pages\product-detail.html ===
styleBlocks=1 (after pages.css=True)
inlineScripts=0 (after main.js=True)
hasMainId=True hasShell=True hasMain2Ref=False
unknownCssVars=
brokenLinks=' + esc(galleryItems[0].src) + ', ' + esc(item.src) + ', ' + esc(rel.image) + '

=== CHECKING pages\compare.html ===
styleBlocks=1 (after pages.css=True)
inlineScripts=0 (after main.js=True)
hasMainId=True hasShell=True hasMain2Ref=False
unknownCssVars=
brokenLinks=' + esc(selectedProd.image) + ', ' + esc(p.image) + ', ' + detailUrl + ', ' + esc(p.image) + ', ' + detailUrl + ', ' + esc(p.image) + '



``````
</details>

### Assistant Turn [Step 59 | 2026-11-30T11:38:09Z]

**Tool Calls:**
- `run_command`: `{"CommandLine":"$root = \"C:\\Users\\Nadeem Iqbal\\Downloads\\TechVault-Website\\TechVault-Website\"\n$assigned = @(\"pages\\components.html\", \"pages\\product-detail.html\", \"pages\\compare.html\")\n\nforeach ($rel in $assigned) {\n  $path = Join-Path $root $rel\n  $html = Get-Content $path -Raw\n  Write-Output \"=== $rel ===\"\n\n  # Check opening script tags only\n  $scriptTags = [regex]::Matches($html, \u0027\u003cscript([^\u003e]*)\u003e\u0027)\n  $extScripts = @()\n  $inlScripts = 0\n  foreach ($m in $scriptTags) {\n    $attrs = $m.Groups[1].Value\n    if ($attrs -match \u0027\\bsrc=\u0027) { $extScripts += $attrs.Trim() } else { $inlScripts++ }\n  }\n  Write-Output \"External scripts: $($extScripts -join \u0027 | \u0027)\"\n  Write-Output \"Inline script blocks: $inlScripts\"\n\n  # Strip inline script before checking href/src links\n  $htmlNoScript = [regex]::Replace($html, \u0027\u003cscript\\b[^\u003e]*\u003e[\\s\\S]*?\u003c/script\u003e\u0027, \u0027\u0027)\n  $links = [regex]::Matches($htmlNoScript, \u0027(?:href|src)=\"([^\"]+)\"\u0027) | ForEach-Object { $_.Groups[1].Value } | Where-Object { $_ -notmatch \u0027^(https?:|data:|tel:|mailto:|#)\u0027 }\n  $broken = @()\n  foreach ($lnk in $links) {\n    $clean = ($lnk -split \u0027[?#]\u0027)[0]\n    if (-not $clean) { continue }\n    $resolved = [System.IO.Path]::GetFullPath((Join-Path (Split-Path $path) $clean))\n    if (-not (Test-Path $resolved)) { $broken += $lnk }\n  }\n  Write-Output \"Broken static links: $(if ($broken.Count) { $broken -join \u0027, \u0027 } else { \u0027NONE\u0027 })\"\n\n  # Check brace/paren balance in inline script\n  $inlMatch = [regex]::Matches($html, \u0027\u003cscript\u003e([\\s\\S]*?)\u003c/script\u003e\u0027)\n  foreach ($im in $inlMatch) {\n    $js = $im.Groups[1].Value\n    $openCurly = ([regex]::Matches($js, \u0027\\{\u0027)).Count\n    $closeCurly = ([regex]::Matches($js, \u0027\\}\u0027)).Count\n    $openParen = ([regex]::Matches($js, \u0027\\(\u0027)).Count\n    $closeParen = ([regex]::Matches($js, \u0027\\)\u0027)).Count\n    Write-Output \"Inline JS balance: {=$openCurly }=$closeCurly (=$openParen )=$closeParen\"\n    Write-Output \"Uses addToCart=$($js -match \u0027addToCart\u0027) showToast=$($js -match \u0027showToast\u0027) toggleWishlistGuarded=$($js -match \u0027typeof window\\.toggleWishlist\u0027) toLocaleString=$($js -match \u0027toLocaleString\u0027)\"\n  }\n}","WaitMsBeforeAsync":5000,"toolSummary":"Verify scripts, links, and JS calls"}`

<details><summary>Step 60 (GENERIC) Details</summary>

``````
Created At: 2026-11-30T16:38:21+05:00
Completed At: 2026-11-30T16:38:46+05:00
Created At: 2026-11-30T16:38:21+05:00
Completed At: 2026-11-30T16:38:46+05:00
Command exited with code 0.

Command output:
=== pages\components.html ===
External scripts: src="../js/data.js" | src="../js/main.js"
Inline script blocks: 1
Broken static links: NONE
Inline JS balance: {=132 }=132 (=450 )=450
Uses addToCart=True showToast=True toggleWishlistGuarded=True toLocaleString=True
=== pages\product-detail.html ===
External scripts: src="../js/data.js" | src="../js/main.js"
Inline script blocks: 1
Broken static links: NONE
Inline JS balance: {=123 }=123 (=358 )=358
Uses addToCart=True showToast=True toggleWishlistGuarded=True toLocaleString=True
=== pages\compare.html ===
External scripts: src="../js/data.js" | src="../js/main.js"
Inline script blocks: 1
Broken static links: NONE
Inline JS balance: {=198 }=198 (=604 )=604
Uses addToCart=True showToast=True toggleWishlistGuarded=False toLocaleString=True

``````
</details>

### Assistant Turn [Step 61 | 2026-11-30T11:38:46Z]

**Tool Calls:**
- `run_command`: `{"CommandLine":"$root = \"C:\\Users\\Nadeem Iqbal\\Downloads\\TechVault-Website\\TechVault-Website\"\nGet-ChildItem -File $root | Select-Object Name, Length, LastWriteTime\nGet-ChildItem -File (Join-Path $root \"css\") | Select-Object Name, Length, LastWriteTime\nGet-ChildItem -File (Join-Path $root \"js\") | Select-Object Name, Length, LastWriteTime","WaitMsBeforeAsync":5000,"toolSummary":"Check protected root, css, and js files"}`

<details><summary>Step 62 (GENERIC) Details</summary>

``````
Created At: 2026-11-30T16:38:51+05:00
Completed At: 2026-11-30T16:39:04+05:00
Created At: 2026-11-30T16:38:51+05:00
Completed At: 2026-11-30T16:39:04+05:00
Command exited with code 0.

Command output:

Name             Length LastWriteTime        
----             ------ -------------        
DESIGN_SYSTEM.md   2735 11/30/2026 4:05:18 PM
index.html        47441 11/30/2026 4:05:18 PM
README.md          5918 11/30/2026 4:05:18 PM
pages.css         41485 11/30/2026 4:05:18 PM
style.css         31123 11/30/2026 4:05:18 PM
data.js           20403 11/30/2026 4:05:18 PM
main.js           66242 11/30/2026 4:05:18 PM



``````
</details>

### Assistant Turn [Step 63 | 2026-11-30T11:39:04Z]

**Tool Calls:**
- `update_steps`: `{"steps":[{"status":"done","title":"Build and verify components catalog page"},{"status":"done","title":"Build and verify product detail page"},{"status":"done","title":"Build hardware comparison page"},{"status":"done","title":"Run static and integrity verification checks"}]}`

<details><summary>Step 64 (GENERIC) Details</summary>

``````
Created At: 2026-11-30T16:39:10+05:00
Completed At: 2026-11-30T16:39:10+05:00
Created At: 2026-11-30T16:39:10+05:00
Completed At: 2026-11-30T16:39:10+05:00
OK
``````
</details>

### Assistant Turn [Step 65 | 2026-11-30T11:39:11Z]

All three assigned pages are complete and verified, with all shared files (`index.html`, `css/style.css`, `css/pages.css`, `js/data.js`, `js/main.js`, and all other `pages/*.html`) preserved untouched. The hanging verification task (`task-44`) was stopped, and neither `components.html` nor `product-detail.html` was overwritten.

### 1. Files Created
- [components.html](file:///C:/Users/Nadeem%20Iqbal/Downloads/TechVault-Website/TechVault-Website/pages/components.html) (58,618 bytes)

### 2. Files Modified
- [product-detail.html](file:///C:/Users/Nadeem%20Iqbal/Downloads/TechVault-Website/TechVault-Website/pages/product-detail.html) (54,849 bytes)
- [compare.html](file:///C:/Users/Nadeem%20Iqbal/Downloads/TechVault-Website/TechVault-Website/pages/compare.html) (60,583 bytes)

### 3. Features Implemented
- **[components.html](file:///C:/Users/Nadeem%20Iqbal/Downloads/TechVault-Website/TechVault-Website/pages/components.html)**:
  - Dynamically loads `PRODUCTS` filtered to `category === 'components'` (5 catalog items: RTX 4080 Super, Ryzen 7 7800X3D, Samsung 990 PRO, NZXT Kraken Elite 360, Corsair RM850x Shift) with PKR formatting (`toLocaleString('en-US')`).
  - Four-column desktop product grid (`repeat(4, minmax(0, 1fr))`), adapting to 2 columns on tablet/laptop (`<= 1200px`) and 1 column on mobile (`<= 640px`), with a collapsible filter drawer below `1024px`.
  - Interactive category filters (`All Components`, `Graphics Cards (GPUs)`, `Processors (CPUs)`, `Motherboards`, `RAM`, `Storage, Cooling & PSU`) with empty-state handling for zero-entry categories (`Motherboards`, `RAM`), dual min/max PKR price-range sliders with reset, dynamic brand checkboxes (`AMD`, `ASUS ROG Strix`, `Corsair`, `NZXT`, `Samsung`), search input, sorting (`Default`, `Price: Low to High`, `Price: High to Low`, `Rating: Highest First`, `Rating: Lowest First`), active filter chips, and `Clear All Filters`.
  - Product cards wire up `addToCart(product.id, 1)`, safe wishlist toggling (`typeof window.toggleWishlist === 'function'` check with `localStorage` `techvault_wishlist_v1` fallback + `showToast()`), compare toggling (`techvault_compare_ids_v1`), and `View Details` links (`product-detail.html?id=...`).
- **[product-detail.html](file:///C:/Users/Nadeem%20Iqbal/Downloads/TechVault-Website/TechVault-Website/pages/product-detail.html)**:
  - Resolves the selected product via `?id=` URL parameter first, then `localStorage` (`techvault_selected_product_id`) fallback, and renders an error card with a `Return to Components Catalog` link for invalid/missing IDs.
  - Displays dynamic name, brand, category, SKU, PKR price/original price/savings, rating, review count, stock status, description, quantity selector + `addToCart(product.id, qty)`, guarded wishlist toggle, and `Compare Specifications` link (`compare.html?add=...`).
  - Interactive image gallery using actual `product.image` (or `product.images` when present) with clickable thumbnails, click-to-zoom toggle, and inline SVG fallback on image load errors.
  - Category-specific technical specification sheet (GPUs, CPUs, Motherboards, RAM, plus general catalog spec rows for Storage/Cooling/PSU/Peripherals/Monitors) extracted strictly from `product.specs` and showing `Not specified in catalog` for unpopulated fields.
  - Customer reviews section displaying real `product.rating` and `product.reviewsCount` with clearly labeled `Demo Content` illustrative review cards when no per-review entries exist in `PRODUCTS`, plus dynamic `Related Products` cards.
- **[compare.html](file:///C:/Users/Nadeem%20Iqbal/Downloads/TechVault-Website/TechVault-Website/pages/compare.html)**:
  - Synchronized dual selection for up to 3 products: **Method A** (3 searchable product slot dropdowns preventing duplicates and supporting remove/replace) and **Method B** (filterable catalog cards with `+ Add to Compare` / `Remove` toggles).
  - Side-by-side comparison table inside a horizontally scrollable `.compare-table-scroll` container displaying image, name, brand, category, PKR price, discount savings, rating, availability, SKU, `Add to Cart`, `Remove`, `Add Another Product`, `Clear All`, and empty/preset state.
  - Difference and directional highlighting (`↓ Lowest Price`, `↑ Highest Rated`, `↑ Biggest Savings`, `Identical`, `Differs`), lower-is-better handling for TDP/latency, and cross-category handling that avoids ranking unrelated technical specs while displaying each component's native `specs[]` per column.

### 4. How the Three Pages Connect
- [components.html](file:///C:/Users/Nadeem%20Iqbal/Downloads/TechVault-Website/TechVault-Website/pages/components.html) links each product to `product-detail.html?id=PRODUCT_ID` (also saving `techvault_selected_product_id` in `localStorage`) and syncs `+ Compare` selections to `techvault_compare_ids_v1` with a header link to [compare.html](file:///C:/Users/Nadeem%20Iqbal/Downloads/TechVault-Website/TechVault-Website/pages/compare.html).
- [product-detail.html](file:///C:/Users/Nadeem%20Iqbal/Downloads/TechVault-Website/TechVault-Website/pages/product-detail.html) links back via breadcrumbs and `Back to Components` to [components.html](file:///C:/Users/Nadeem%20Iqbal/Downloads/TechVault-Website/TechVault-Website/pages/components.html) (including `?category=...`), links `Compare Specifications` to `compare.html?add=PRODUCT_ID`, and links related products to `product-detail.html?id=...`.
- [compare.html](file:///C:/Users/Nadeem%20Iqbal/Downloads/TechVault-Website/TechVault-Website/pages/compare.html) reads `?add=` / `?ids=` and `techvault_compare_ids_v1`, links compared products to `product-detail.html?id=...`, and links back to [components.html](file:///C:/Users/Nadeem%20Iqbal/Downloads/TechVault-Website/TechVault-Website/pages/components.html). All three pages share the `techvault_cart_v1` cart drawer via `main.js`.

### 5. Tests Performed
- **Static & integrity checks (after all edits, across all 3 pages and protected files)**:
  - Verified all protected files (`DESIGN_SYSTEM.md`, `index.html`, `README.md`, `css/style.css`, `css/pages.css`, `js/data.js`, `js/main.js`, and all other `pages/*.html`) retain original sizes and timestamps.
  - Verified each assigned file has `<main id="page-content">`, intact shared shell (`header`, cart drawer, search modal, `footer`), 1 `<style>` block after `../css/pages.css`, 1 inline `<script>` block after `../js/main.js`, zero references to `main_2.js`, zero undefined CSS custom properties against `css/style.css`, zero broken static relative links, and balanced `{}`/`()` delimiters in inline JS.
- **Earlier headless Chrome runs (prior to stopping `task-44`)**:
  - `components.html`: Verified 5 component cards load, 4-column desktop grid (`1440px`), 2-column (`1024px`, `768px`), 1-column (`390px`), zero horizontal overflow across tested widths, category/empty-state (`Motherboards`), sorting, brand filter (`AMD`), combined price slider + search, `addToCart`, and wishlist `localStorage`.
  - `product-detail.html`: Verified `?id=1`, `localStorage` fallback without `?id`, `?id=2` CPU spec parsing, `?id=999` error card, thumbnail zoom toggle, quantity + cart badge update, wishlist persistence, and `1440px`/`1024px` overflow (`task-44` was cancelled before completing its final viewports).

### 6. Remaining Limitations
- Interactive browser execution was not re-run on `compare.html` or the `768px`/`390px`/`320px` viewports of `product-detail.html` to avoid another hanging headless Chrome process.
- The `PRODUCTS` array in [data.js](file:///C:/Users/Nadeem%20Iqbal/Downloads/TechVault-Website/TechVault-Website/js/data.js) contains 8 items total and no entries for `Motherboards` or `RAM`, no multiple items sharing the same `categoryLabel`, and no per-review objects, so those states fall back to empty-category messages, cross-category specification handling, and clearly labeled demo review previews respectively.

## User Prompt #3 [Step 66 | 2026-11-30T11:45:48Z]

``````markdown
<USER_REQUEST>
Create the folder docs/ai-logs/26i-3118/ and save the full, unedited transcript of our current session into docs/ai-logs/26i-3118/session-01.md, or tell me the exact built-in slash command / local log file path in C:\Users\Nadeem Iqbal\.gemini\antigravity-cli where this session is stored.
</USER_REQUEST>
<ADDITIONAL_METADATA>
The current local time is: 2026-11-30T16:45:48+05:00.
</ADDITIONAL_METADATA>
``````

---

### Assistant Turn [Step 67 | 2026-11-30T11:45:49Z]

**Tool Calls:**
- `run_command`: `{"CommandLine":"Get-ChildItem -Force \"C:\\Users\\Nadeem Iqbal\\.gemini\\antigravity-cli\\brain\\23021385-6932-45fb-9501-dfdc9a1527d7\\.system_generated\\logs\" | Select-Object FullName, Length, LastWriteTime","WaitMsBeforeAsync":5000,"toolSummary":"Check local transcript files"}`
- `read_file`: `{"EndLine":60,"Path":"C:\\Users\\Nadeem Iqbal\\Downloads\\TechVault-Website\\TechVault-Website\\docs\\ai-logs\\26i-3147\\session-01.md","StartLine":1}`

<details><summary>Step 68 (GENERIC) Details</summary>

``````
Created At: 2026-11-30T16:46:00+05:00
Completed At: 2026-11-30T16:46:05+05:00
Created At: 2026-11-30T16:46:00+05:00
Completed At: 2026-11-30T16:46:05+05:00
Command exited with code 0.

Command output:

FullName                                                                                                                              Length LastWriteTime        
--------                                                                                                                              ------ -------------        
C:\Users\Nadeem Iqbal\.gemini\antigravity-cli\brain\23021385-6932-45fb-9501-dfdc9a1527d7\.system_generated\logs\chunks                       11/30/2026 4:09:27 PM
C:\Users\Nadeem Iqbal\.gemini\antigravity-cli\brain\23021385-6932-45fb-9501-dfdc9a1527d7\.system_generated\logs\transcript.jsonl      145784 11/30/2026 4:46:01 PM
C:\Users\Nadeem Iqbal\.gemini\antigravity-cli\brain\23021385-6932-45fb-9501-dfdc9a1527d7\.system_generated\logs\transcript_full.jsonl 557828 11/30/2026 4:46:01 PM



``````
</details>

<details><summary>Step 69 (GENERIC) Details</summary>

``````
Created At: 2026-11-30T16:46:01+05:00
Completed At: 2026-11-30T16:46:05+05:00
Created At: 2026-11-30T16:46:01+05:00
Completed At: 2026-11-30T16:46:05+05:00
Showing lines 1-60 of 3344
1: # Antigravity AI Session Transcript — Session 01
2: 
3: - **Conversation ID:** `fd12f4d8-b6d8-47c9-9337-1207705b9d64`
4: - **Student / Roll Tag:** `26i-3147`
5: - **Workspace Directory:** `C:\Users\Saad\Desktop\TechVault-Website`
6: - **CLI Local Log Source:** `C:\Users\Saad\.gemini\antigravity-cli\brain\fd12f4d8-b6d8-47c9-9337-1207705b9d64\.system_generated\logs\transcript_full.jsonl`
7: - **Export Date:** 2026-11-21
8: - **Total Interaction Steps:** 303
9: 
10: ---
11: 
12: ## 👤 User Prompt #1 [Step 0 | 2026-11-21T06:02:52Z]
13: 
14: ```markdown
15: <USER_REQUEST>
16: First, update the store brand name from "CoreRig" to "TechVault" across index.html, css/, and js/ so everything matches our TechVault logo in assets/ (also make sure the logo displays cleanly in the navbar and footer).
17: </USER_REQUEST>
18: <ADDITIONAL_METADATA>
19: The current local time is: 2026-11-21T11:02:52+05:00.
20: 
21: The user has uploaded 1 image(s):
22: - C:/Users/Saad/.gemini/antigravity-cli/brain/fd12f4d8-b6d8-47c9-9337-1207705b9d64/.user_uploaded/uploaded_media_1795240972206.png
23: You can embed this image in an artifact if you need the USER to review it.
24: </ADDITIONAL_METADATA>
25: <USER_SETTINGS_CHANGE>
26: The user changed setting `Model Selection` from None to Gemini 3.8 Flash (High). No need to comment on this change if the user doesn't ask about it. If reporting what model you are, please use a human readable name instead of the exact string.
27: </USER_SETTINGS_CHANGE>
28: ```
29: 
30: ---
31: 
32: ### 🤖 Assistant Turn [Step 1 | 2026-11-21T06:02:52Z]
33: 
34: **Tool Calls:**
35: - `run_command`: `{"CommandLine":"Get-ChildItem -Recurse -File | Select-Object FullName; Get-ChildItem -Path assets","WaitMsBeforeAsync":5000,"toolSummary":"Inspect repository files and assets"}`
36: 
37: <details><summary>Step 2 (GENERIC) Details</summary>
38: 
39: ```
40: Created At: 2026-11-21T11:02:58+05:00
41: Tool is running as a background task with task id: fd12f4d8-b6d8-47c9-9337-1207705b9d64/task-2
42: Task Description: Get-ChildItem -Recurse -File | Select-Object FullName; Get-ChildItem -Path assets
43: Task logs are available at: file:///C:/Users/Saad/.gemini/antigravity-cli/brain/fd12f4d8-b6d8-47c9-9337-1207705b9d64/.system_generated/tasks/task-2.log
44: YOU MUST TAKE ONE OF THE FOLLOWING TWO ACTIONS: A) either proceed to other relevant work (if any) or, B) simply update the user with a short message (that you have launched the command and will wait for it to finish) and end the turn.
45:  DO NOTHING ELSE.
46: ```
47: </details>
48: 
49: ### 🤖 Assistant Turn [Step 3 | 2026-11-21T06:03:04Z]
50: 
51: **Tool Calls:**
52: - `manage_task`: `{"Action":"status","TaskId":"fd12f4d8-b6d8-47c9-9337-1207705b9d64/task-2"}`
53: 
54: <details><summary>Step 4 (GENERIC) Details</summary>
55: 
56: ```
57: Created At: 2026-11-21T11:03:07+05:00
58: Completed At: 2026-11-21T11:03:08+05:00
59: Created At: 2026-11-21T11:03:07+05:00
60: Completed At: 2026-11-21T11:03:08+05:00
``````
</details>

### Assistant Turn [Step 70 | 2026-11-30T11:46:05Z]

**Tool Calls:**
- `read_file`: `{"EndLine":8,"Path":"C:\\Users\\Nadeem Iqbal\\.gemini\\antigravity-cli\\brain\\23021385-6932-45fb-9501-dfdc9a1527d7\\.system_generated\\logs\\transcript_full.jsonl","StartLine":1}`

<details><summary>Step 71 (GENERIC) Details</summary>

``````
Created At: 2026-11-30T16:46:15+05:00
Completed At: 2026-11-30T16:46:15+05:00
Created At: 2026-11-30T16:46:15+05:00
Completed At: 2026-11-30T16:46:15+05:00
Partial read (lines 1-8 of 71). Showing bytes 0-46080 of 131622 in this line range, truncated at the 46080-byte limit. To read the rest of this line range, call this tool again with the same StartLine and EndLine and ByteOffset=46080.
1: {"step_index":0,"source":"USER_EXPLICIT","type":"USER_INPUT","status":"DONE","created_at":"2026-11-30T11:09:27Z","content":"<USER_REQUEST>\nRead @DESIGN_SYSTEM.md, @css/style.css, @css/pages.css, @js/data.js, and @js/main.js completely before writing any code. These contain our mandatory project rules, color/font CSS variables, product catalog (PRODUCTS), and shared cart/navbar functions (addToCart, toggleWishlist, showToast).\n\nNow build all 3 of my assigned pages one by one:\n\n@pages/components.html — Build a complete, interactive, responsive strictly inside <main> ... </main>.\n\n@pages/product-detail.html — Build a complete, interactive, responsive strictly inside <main> ... </main>.\n\n@pages/compare.html — Build a complete, interactive, responsive strictly inside <main> ... </main>.\n\nFor EVERY ONE of these 3 files, follow every rule in @DESIGN_SYSTEM.md strictly:\n\nDo NOT modify, delete, or rewrite the <header>, navbar, slide-over cart drawer, search modal, <footer>, or any shared CSS/JS files (style.css, pages.css, data.js, main.js).\n\nUpdate only the <title> and <meta name=\"description\"> in <head> to match each specific page.\n\nPut ALL page-specific CSS inside a single <style> block in <head> (after ../css/pages.css) and ALL page-specific JS inside a single <script> block at the bottom of <body> (after ../js/main.js).\n\nUse ONLY our existing :root CSS variables for all colors and fonts—never invent new fonts or hardcode page background colors.\n\nLoad real products dynamically from PRODUCTS in data.js (prices in PKR) and wire up working addToCart() buttons. give these instructions to the prompt asw\n# ANTIGRAVITY AI — TECHVAULT THREE-PAGE DEVELOPMENT TASK\n\nI am working on a university IICT assignment. I need you to build three complete, interactive and responsive pages for my existing TechVault PC hardware e-commerce website.\n\nThe pages must integrate seamlessly with the existing website. They must not look like separate websites or independent templates.\n\n## PART 1 — MANDATORY PROJECT INSPECTION\n\nBefore writing any code, read the following files completely:\n\n- `@DESIGN_SYSTEM.md`\n- `@css/style.css`\n- `@css/pages.css`\n- `@js/data.js`\n- `@js/main.js`\n\nThese files contain the mandatory project rules, CSS variables, fonts, product catalog (`PRODUCTS`), and shared cart/navbar functionality.\n\nUnderstand the existing HTML structure, product object structure, JavaScript functions, localStorage implementation, navigation and reusable CSS classes.\n\nDo not start implementation until you understand the existing project.\n\n# PART 2 — STRICT PROJECT RULES\n\nFor EVERY ONE of the three assigned HTML files, follow every rule in `DESIGN_SYSTEM.md`.\n\n### A. Files you are allowed to modify\n\nYou may create or modify ONLY these three HTML files:\n\n1. `pages/components.html`\n2. `pages/product-detail.html`\n3. `pages/compare.html`\n\n`components.html` does not currently exist, so create it.\n\nThe other two files already exist. Build upon their existing structure.\n\n**DO NOT modify, delete, overwrite or rewrite:**\n\n- `index.html`\n- `css/style.css`\n- `css/pages.css`\n- `js/data.js`\n- `js/main.js`\n- Any other existing HTML, CSS or JavaScript files.\n\nDo not create additional CSS or JavaScript files.\n\n### B. Preserve the existing website structure\n\nFor all three pages:\n\n- Do not modify the existing `<header>`.\n- Do not modify the navbar.\n- Do not modify the announcement bar.\n- Do not modify the slide-over cart drawer.\n- Do not modify the search modal.\n- Do not modify the `<footer>`.\n- Do not rewrite existing shared scripts or stylesheets.\n- Preserve all existing relative paths.\n\nBuild ALL new page content strictly inside:\n\n`<main id=\"page-content\"> ... </main>`\n\nOnly update the following elements outside the main content:\n\n- `<title>` inside `<head>`.\n- `<meta name=\"description\">` inside `<head>`.\n- One page-specific `<style>` block inside `<head>`.\n- One page-specific `<script>` block at the bottom of `<body>`.\n\nDo not modify any other parts of the existing page shell.\n\n### C. Page-specific CSS\n\nPut ALL page-specific CSS inside ONE `<style>` block in `<head>`.\n\nIt must appear after:\n\n`../css/pages.css`\n\nDo not create separate CSS files.\n\nUse ONLY existing `:root` CSS variables for all colors and fonts.\n\nNever:\n\n- Invent new fonts.\n- Hardcode page background colors.\n- Introduce a separate color system.\n- Override the global website design unnecessarily.\n\nReuse existing classes wherever possible, including:\n\n- `.container`\n- `.btn-primary`\n- `.btn-outline`\n- `.product-card`\n- `.badge`\n- `.section-header`\n\n### D. Page-specific JavaScript\n\nPut ALL page-specific JavaScript inside ONE `<script>` block at the bottom of `<body>`.\n\nIt must appear after the existing shared scripts:\n\n- `../js/data.js`\n- `../js/main.js`\n\nDo not create additional JavaScript files.\n\nUse the actual `main.js` file. Do not reference the nonexistent `main_2.js`.\n\n### E. Product data and shared functionality\n\nLoad real products dynamically from the existing global `PRODUCTS` array.\n\nDo not hardcode fake product names, images or prices.\n\nAll prices must be displayed in PKR and formatted appropriately using `.toLocaleString()`.\n\nReuse existing shared functions:\n\n- `addToCart(productId)`\n- `showToast(message, type)`\n- `toggleWishlist(productId)`, ONLY if it actually exists and is accessible in the project.\n\nVerify the actual function definitions and availability in `main.js` before using them.\n\nNever modify `main.js` to add missing functions.\n\nDo not create a separate cart system. All Add to Cart buttons must integrate with the existing shared cart.\n\nIf an expected shared function does not exist, do not call it blindly. Use an appropriate page-local implementation only where it can safely integrate with the existing project.\n\n### F. Product catalog restrictions\n\nThe existing `PRODUCTS` array is the authoritative source of product information.\n\nDo not modify `data.js` to add products.\n\nDo not fabricate products or present invented specifications, prices, images or ratings as real catalog information.\n\nIf a requested category has no products in `PRODUCTS`, still display the category filter and a useful empty-state message rather than inventing catalog entries.\n\n---\n\n# PART 3 — THE THREE ASSIGNED PAGES\n\n## PAGE 1: PC COMPONENTS CATALOG\n\n**File:** `pages/components.html`\n\nCreate a complete PC components catalog for a gaming-focused PC hardware store.\n\n### 1. Product categories\n\nInclude these four categories:\n\n- Graphics Cards (GPUs)\n- Processors (CPUs)\n- Motherboards\n- RAM\n\nLoad available products dynamically from `PRODUCTS`.\n\nProducts must be categorized using the actual data structure.\n\n### 2. Product grid\n\nDesktop layout must display exactly four products per row when sufficient products are available.\n\nAdapt the grid for tablets and mobile devices.\n\nEach product card should display:\n\n- Product image.\n- Product name.\n- Brand.\n- Category.\n- Price in PKR.\n- Rating and review count where available.\n- Add to Cart button.\n- Wishlist button where supported.\n- View Details button.\n\nThe View Details button must open:\n\n`product-detail.html?id=PRODUCT_ID`\n\nPass the actual product ID dynamically.\n\n### 3. Price-range slider\n\nCreate a functional JavaScript price-range filter.\n\nRequirements:\n\n- Minimum and maximum price selection.\n- Display selected price range.\n- Update products immediately.\n- Reset price range option.\n- Combine correctly with other filters.\n\n### 4. Brand checkboxes\n\nGenerate relevant brand checkboxes from available products.\n\nAllow multiple brand selections.\n\nSelecting and deselecting brands must update the product grid immediately.\n\nDo not display irrelevant brands.\n\n### 5. Sorting dropdown\n\nInclude:\n\n- Default Sorting.\n- Price: Low to High.\n- Price: High to Low.\n- Rating: Highest First.\n- Rating: Lowest First.\n\nSorting must work with the other active filters.\n\n### 6. Additional features\n\nInclude:\n\n- Search by product name or brand.\n- Category filtering.\n- Product count.\n- Clear All Filters.\n- Empty search results message.\n\nAll filters must work together without refreshing the page.\n\n### 7. Filtering layout\n\nUse a sidebar for filters on desktop.\n\nOn mobile, make the sidebar collapsible through a clearly visible filter button.\n\n---\n\n## PAGE 2: PRODUCT DETAILS & SPECIFICATION SHEET\n\n**File:** `pages/product-detail.html`\n\nCreate a dynamic product details page.\n\n### 1. Dynamic product loader\n\nLoad the selected product using this priority:\n\n1. URL parameter.\n2. localStorage fallback.\n\nExample:\n\n`product-detail.html?id=1`\n\nUse the actual product ID to retrieve the product from `PRODUCTS`.\n\nNever hardcode a particular product into the page.\n\nIf no valid product is found, show a useful error message and a button to return to the components catalog.\n\n### 2. Product information\n\nDisplay:\n\n- Product name.\n- Brand.\n- Category.\n- Price in PKR.\n- Rating.\n- Review count.\n- Availability.\n- Product description.\n\nInclude Add to Cart and Wishlist options where supported.\n\n### 3. Interactive image gallery\n\nInclude:\n\n- Main product image.\n- Thumbnail images where available.\n- Clickable thumbnails.\n- Main image switching.\n- Responsive image sizing.\n- Image fallback for unavailable images.\n\nUse the actual product image information.\n\n### 4. Technical specifications\n\nGenerate a dynamic specification table based on the selected product category.\n\nFor GPUs, display relevant fields such as:\n\n- GPU architecture.\n- VRAM.\n- Memory type.\n- Memory bus.\n- Core clock.\n- Boost clock.\n- TDP.\n- Interface.\n\nFor CPUs:\n\n- Socket.\n- Cores.\n- Threads.\n- Base clock.\n- Boost clock.\n- Cache.\n- TDP.\n\nFor motherboards:\n\n- Socket.\n- Chipset.\n- Form factor.\n- RAM type.\n- RAM slots.\n- Maximum RAM capacity.\n- Expansion slots.\n- Connectivity.\n\nFor RAM:\n\n- Memory type.\n- Capacity.\n- Speed.\n- Latency.\n- Number of modules.\n- Voltage.\n\nOnly display specifications supported by the actual product data.\n\nIf information is unavailable, display an appropriate unavailable indicator instead of inventing technical values.\n\n### 5. Customer reviews\n\nInclude a properly designed review section.\n\nDisplay actual review data if available.\n\nIf no review data exists, clearly label any illustrative sample reviews as demo content.\n\nInclude:\n\n- Customer name.\n- Star rating.\n- Review date.\n- Review title.\n- Review comment.\n- Average rating.\n- Total reviews.\n- Rating distribution where supported.\n\n### 6. Cart and wishlist integration\n\nConnect Add to Cart to the existing:\n\n`addToCart(productId)`\n\nUse the actual product ID.\n\nUse the existing toast notification functionality.\n\nDo not create another cart implementation.\n\nVerify the existence of `toggleWishlist()` before using it.\n\n### 7. Additional elements\n\nInclude:\n\n- Breadcrumb navigation.\n- Back to Components button.\n- Related products from `PRODUCTS`.\n- Responsive layout.\n- Proper empty and error states.\n\n---\n\n## PAGE 3: HARDWARE COMPARISON TOOL\n\n**File:** `pages/compare.html`\n\nCreate an interactive hardware comparison tool that allows users to compare up to THREE PC components side by side.\n\n### 1. Product selection\n\nProvide BOTH selection methods.\n\n**Method A: Searchable dropdowns**\n\n- Three searchable product dropdowns.\n- Search by product name or brand.\n- Load options from `PRODUCTS`.\n- Prevent duplicate selections.\n- Allow products to be removed or replaced.\n\n**Method B: Product cards**\n\nDisplay selectable product cards with:\n\n- Image.\n- Product name.\n- Brand.\n- Category.\n- Price.\n- Add to Compare button.\n\nBoth methods must update the same comparison selection.\n\n### 2. Comparison table\n\nOnce products are selected, generate a side-by-side comparison table.\n\nInclude:\n\n- Product image.\n- Product name.\n- Brand.\n- Category.\n- Price.\n- Rating.\n- Technical specifications.\n- Availability.\n\nAll information must come from the selected product objects.\n\n### 3. Specification comparisons\n\nCompare relevant specifications according to the product category.\n\nExamples:\n\n- GPU versus GPU.\n- CPU versus CPU.\n- Motherboard versus motherboard.\n- RAM versus RAM.\n\nDo not compare unrelated technical specifications.\n\nIf products from different categories are selected, handle the situation appropriately rather than presenting misleading comparisons.\n\n### 4. Difference highlighting\n\nThis is an important requirement.\n\nThe comparison table must:\n\n- Highlight specifications that differ.\n- Identify better specifications when a meaningful comparison is possible.\n- Use visual indicators, labels or arrows.\n- Make identical specifications easy to identify.\n\nDo not automatically assume that higher numerical values are always better.\n\nFor example, lower power consumption can be preferable.\n\nIf the available specifications cannot establish which product is better, highlight the difference without making unsupported performance claims.\n\n### 5. Additional features\n\nInclude:\n\n- Remove Product button.\n- Clear All button.\n- Add another product option.\n- Empty comparison state.\n- Maximum three products.\n- Responsive comparison layout.\n\nOn mobile, the comparison table must remain usable through horizontal scrolling or another appropriate responsive layout.\n\n---\n\n# PART 4 — DESIGN AND RESPONSIVENESS\n\nThe overall design inspiration is a gaming-focused PC hardware store.\n\nFollow the existing project's CSS variables, fonts, components and design rules.\n\nDo not introduce an independent design system.\n\nAll three pages must be fully responsive.\n\nTest at these approximate viewport sizes:\n\n- Desktop: 1440px.\n- Laptop: 1024px.\n- Tablet: 768px.\n- Mobile: 390px.\n- Small mobile: 320px.\n\nEnsure:\n\n- No horizontal overflow except intentionally scrollable comparison tables.\n- No overlapping text or buttons.\n- Proper product image scaling.\n- Touch-friendly mobile buttons.\n- Collapsible filters.\n- Readable specifications.\n- Consistent spacing and typography.\n\n---\n\n# PART 5 — TESTING AND VERIFICATION\n\nAfter implementing the three pages, test every feature.\n\n### Components catalog\n\n- Products load from `PRODUCTS`.\n- Four-column desktop grid works.\n- Price slider works.\n- Brand checkboxes work.\n- Sorting works.\n- Search works.\n- Category filtering works.\n- Combined filters work.\n- Clear All Filters works.\n- Product Details navigation passes the correct ID.\n- Add to Cart works.\n\n### Product details\n\n- URL parameter loading works.\n- localStorage fallback works.\n- Invalid product handling works.\n- Product information is dynamic.\n- Image gallery works.\n- Specifications are category-specific.\n- Reviews display correctly.\n- Add to Cart uses the shared cart.\n- Wishlist does not call nonexistent functions.\n\n### Comparison\n\n- Both selection methods work.\n- Duplicate products are prevented.\n- Maximum of three products is enforced.\n- Products can be removed.\n- Clear All works.\n- Comparison table updates dynamically.\n- Specification differences are highlighted.\n- Better-specification indicators are sensible.\n- Mobile comparison remains usable.\n\n### Final technical checks\n\n- No JavaScript console errors.\n- No broken images.\n- No broken relative links.\n- No missing CSS or JS resources.\n- No changes to protected shared files.\n- No changes outside the three assigned HTML files.\n- No broken navbar, cart drawer, search modal or footer.\n\n# PART 6 — IMPLEMENTATION ORDER\n\nBuild the pages in this exact order:\n\n1. `components.html`\n2. `product-detail.html`\n3. `compare.html`\n\nAfter each page, verify its functionality before proceeding to the next.\n\nFinally, test all three pages together to ensure their navigation and product-selection workflows are connected.\n\n# FINAL INSTRUCTION\n\nThis is an existing website, not a request to generate a new project.\n\nPreserve the existing website shell and shared functionality.\n\nMake the three pages complete, professional, interactive and responsive.\n\nDo not stop after creating the visual HTML layout. Implement and test the actual functionality.\n\nWhen finished, provide a report containing:\n\n1. Files created.\n2. Files modified.\n3. Features implemented.\n4. How the three pages connect.\n5. Tests performed.\n6. Any remaining limitations.\n\n**Remember: Only the three assigned HTML files may be changed. All shared project files must remain untouched.**\nC:\\Users\\Nadeem Iqbal\\Downloads\\TechVault-Website\\TechVault-Website\n</USER_REQUEST>\n<ADDITIONAL_METADATA>\nThe current local time is: 2026-11-30T16:09:27+05:00.\n</ADDITIONAL_METADATA>\n<USER_SETTINGS_CHANGE>\nThe user changed setting `Model Selection` from None to Gemini 4 Hydrogen (High). No need to comment on this change if the user doesn't ask about it. If reporting what model you are, please use a human readable name instead of the exact string.\n</USER_SETTINGS_CHANGE>"}
2: {"step_index":1,"source":"MODEL","type":"PLANNER_RESPONSE","status":"DONE","created_at":"2026-11-30T11:09:27Z","model":"gemini-4-hydrogen-high","input_tokens":13681,"cache_read_tokens":0,"output_tokens":403,"tool_calls":[{"name":"run_command","args":{"CommandLine":"Get-ChildItem -Recurse -File \"C:\\Users\\Nadeem Iqbal\\Downloads\\TechVault-Website\\TechVault-Website\" | Select-Object FullName, Length","WaitMsBeforeAsync":5000,"toolSummary":"List project files"}},{"name":"read_file","args":{"Path":"C:\\Users\\Nadeem Iqbal\\Downloads\\TechVault-Website\\TechVault-Website\\DESIGN_SYSTEM.md"}},{"name":"read_file","args":{"Path":"C:\\Users\\Nadeem Iqbal\\Downloads\\TechVault-Website\\TechVault-Website\\css\\style.css"}},{"name":"read_file","args":{"Path":"C:\\Users\\Nadeem Iqbal\\Downloads\\TechVault-Website\\TechVault-Website\\css\\pages.css"}},{"name":"read_file","args":{"Path":"C:\\Users\\Nadeem Iqbal\\Downloads\\TechVault-Website\\TechVault-Website\\js\\data.js"}},{"name":"read_file","args":{"Path":"C:\\Users\\Nadeem Iqbal\\Downloads\\TechVault-Website\\TechVault-Website\\js\\main.js"}}]}
3: {"step_index":2,"source":"MODEL","type":"GENERIC","status":"DONE","created_at":"2026-11-30T11:09:31Z","content":"Created At: 2026-11-30T16:09:31+05:00\nCompleted At: 2026-11-30T16:09:41+05:00\nCreated At: 2026-11-30T16:09:31+05:00\nCompleted At: 2026-11-30T16:09:41+05:00\nCommand exited with code 0.\n\nCommand output:\n\r\nFullName                                                                                                       Length\r\n--------                                                                                                       ------\r\nC:\\Users\\Nadeem Iqbal\\Downloads\\TechVault-Website\\TechVault-Website\\DESIGN_SYSTEM.md                             2735\r\nC:\\Users\\Nadeem Iqbal\\Downloads\\TechVault-Website\\TechVault-Website\\index.html                                  47441\r\nC:\\Users\\Nadeem Iqbal\\Downloads\\TechVault-Website\\TechVault-Website\\README.md                                    5918\r\nC:\\Users\\Nadeem Iqbal\\Downloads\\TechVault-Website\\TechVault-Website\\assets\\images\\logo-light.png                 9675\r\nC:\\Users\\Nadeem Iqbal\\Downloads\\TechVault-Website\\TechVault-Website\\assets\\images\\logo.original.png             16185\r\nC:\\Users\\Nadeem Iqbal\\Downloads\\TechVault-Website\\TechVault-Website\\assets\\images\\logo.png                      10004\r\nC:\\Users\\Nadeem Iqbal\\Downloads\\TechVault-Website\\TechVault-Website\\css\\pages.css                               41485\r\nC:\\Users\\Nadeem Iqbal\\Downloads\\TechVault-Website\\TechVault-Website\\css\\style.css                               31123\r\nC:\\Users\\Nadeem Iqbal\\Downloads\\TechVault-Website\\TechVault-Website\\docs\\ai-logs\\26i-3147\\session-01.md        322768\r\nC:\\Users\\Nadeem Iqbal\\Downloads\\TechVault-Website\\TechVault-Website\\docs\\ai-logs\\26i-3147\\session-01.raw.jsonl 638547\r\nC:\\Users\\Nadeem Iqbal\\Downloads\\TechVault-Website\\TechVault-Website\\js\\data.js                                  20403\r\nC:\\Users\\Nadeem Iqbal\\Downloads\\TechVault-Website\\TechVault-Website\\js\\main.js                                  66242\r\nC:\\Users\\Nadeem Iqbal\\Downloads\\TechVault-Website\\TechVault-Website\\pages\\about.html                            19910\r\nC:\\Users\\Nadeem Iqbal\\Downloads\\TechVault-Website\\TechVault-Website\\pages\\account.html                          10450\r\nC:\\Users\\Nadeem Iqbal\\Downloads\\TechVault-Website\\TechVault-Website\\pages\\builds.html                           10450\r\nC:\\Users\\Nadeem Iqbal\\Downloads\\TechVault-Website\\TechVault-Website\\pages\\cart.html                             10450\r\nC:\\Users\\Nadeem Iqbal\\Downloads\\TechVault-Website\\TechVault-Website\\pages\\checkout.html                         10450\r\nC:\\Users\\Nadeem Iqbal\\Downloads\\TechVault-Website\\TechVault-Website\\pages\\compare.html                          10450\r\nC:\\Users\\Nadeem Iqbal\\Downloads\\TechVault-Website\\TechVault-Website\\pages\\contact.html                          26023\r\nC:\\Users\\Nadeem Iqbal\\Downloads\\TechVault-Website\\TechVault-Website\\pages\\deals.html                            10450\r\nC:\\Users\\Nadeem Iqbal\\Downloads\\TechVault-Website\\TechVault-Website\\pages\\faq.html                              10450\r\nC:\\Users\\Nadeem Iqbal\\Downloads\\TechVault-Website\\TechVault-Website\\pages\\gpus.html                             10142\r\nC:\\Users\\Nadeem Iqbal\\Downloads\\TechVault-Website\\TechVault-Website\\pages\\login.html                             4658\r\nC:\\Users\\Nadeem Iqbal\\Downloads\\TechVault-Website\\TechVault-Website\\pages\\monitors.html                          4047\r\nC:\\Users\\Nadeem Iqbal\\Downloads\\TechVault-Website\\TechVault-Website\\pages\\orders.html                           10450\r\nC:\\Users\\Nadeem Iqbal\\Downloads\\TechVault-Website\\TechVault-Website\\pages\\pc-builder.html                        4077\r\nC:\\Users\\Nadeem Iqbal\\Downloads\\TechVault-Website\\TechVault-Website\\pages\\peripherals.html                       4058\r\nC:\\Users\\Nadeem Iqbal\\Downloads\\TechVault-Website\\TechVault-Website\\pages\\processors.html                        4041\r\nC:\\Users\\Nadeem Iqbal\\Downloads\\TechVault-Website\\TechVault-Website\\pages\\product-detail.html                   10450\r\nC:\\Users\\Nadeem Iqbal\\Downloads\\TechVault-Website\\TechVault-Website\\pages\\products.html                         10450\r\nC:\\Users\\Nadeem Iqbal\\Downloads\\TechVault-Website\\TechVault-Website\\pages\\warranty.html                         10450\r\nC:\\Users\\Nadeem Iqbal\\Downloads\\TechVault-Website\\TechVault-Website\\pages\\wishlist.html                         10450\r\n\r\n\r\n"}
4: {"step_index":3,"source":"MODEL","type":"GENERIC","status":"DONE","created_at":"2026-11-30T11:09:31Z","content":"Created At: 2026-11-30T16:09:31+05:00\nCompleted At: 2026-11-30T16:09:41+05:00\nCreated At: 2026-11-30T16:09:31+05:00\nCompleted At: 2026-11-30T16:09:41+05:00\nShowing lines 1-34 of 34\n1: # TECHVAULT — STRICT AI CODING & DESIGN SYSTEM RULES\r\n2: \r\n3: You are building a sub-page inside the `pages/` directory of the **TechVault** Gaming Gear & PC Parts e-commerce website. You MUST follow every rule below without exception.\r\n4: \r\n5: ## 1. FILE & ARCHITECTURE RESTRICTIONS (CRITICAL)\r\n6: - **ONLY edit the assigned HTML file inside `pages/`** (e.g., `pages/products.html`).\r\n7: - **NEVER edit, overwrite, or delete** `index.html`, `css/style.css`, `css/pages.css`, `js/data.js`, or `js/main_2.js`.\r\n8: - **NEVER create separate `.css` or `.js` files.**\r\n9:   - Put ALL page-specific CSS inside a single `<style> ... </style>` block inside `<head>` (placed *after* `../css/pages.css`).\r\n10:   - Put ALL page-specific JavaScript inside a single `<script> ... </script>` block at the bottom of `<body>` (placed *after* `../js/main_2.js`).\r\n11: \r\n12: ## 2. HEADER, FOOTER & SHELL LOCK\r\n13: - **DO NOT modify, rewrite, or delete** anything inside `<header>`, the slide-over cart drawer, the search modal, or `<footer>`.\r\n14: - Build ALL new page content **strictly inside `<main id=\"page-content\"> ... </main>`**.\r\n15: - Keep all existing relative paths (`../css/...`, `../js/...`, `../index.html`) untouched.\r\n16: \r\n17: ## 3. COLORS, FONTS & STYLING (ZERO HARDCODED THEME COLORS)\r\n18: - Inherit the dark gaming hardware aesthetic from `../css/style.css` and `../css/pages.css`.\r\n19: - **NEVER invent new fonts or hardcode page background colors.** Always use the existing CSS variables from `:root` in `css/style.css`:\r\n20:   - Backgrounds: `var(--bg-primary)`, `var(--bg-secondary)`, `var(--bg-card)`, `var(--bg-elevated)`\r\n21:   - Text: `var(--text-primary)`, `var(--text-secondary)`, `var(--text-muted)`\r\n22:   - Brand Accents: `var(--accent-primary)`, `var(--accent-secondary)`, `var(--accent-hover)`\r\n23:   - Borders & Alerts: `var(--border-subtle)`, `var(--success)`, `var(--warning)`, `var(--danger)`\r\n24:   - Fonts: `var(--font-display)` for headings, `var(--font-sans)` for body text, `var(--font-mono)` for prices, specs, and serial numbers.\r\n25: - Reuse existing global classes wherever possible: `.container`, `.btn-primary`, `.btn-outline`, `.product-card`, `.badge`, `.section-header`.\r\n26: \r\n27: ## 4. SHARED DATA & CART INTEGRATION\r\n28: - **NEVER hardcode fake product names, images, or prices.**\r\n29: - Always read products dynamically from the global `PRODUCTS` array already loaded by `../js/data.js` (currency is `PKR`, formatted with `.toLocaleString()`).\r\n30: - Use the existing global functions from `../js/main_2.js` for interactivity:\r\n31:   - `addToCart(productId)` to add items to the shared cart\r\n32:   - `toggleWishlist(productId)` for wishlist buttons\r\n33:   - `showToast(message, type)` for user notifications\r\n34: - Ensure the page is 100% responsive across desktop (`1200px+`), tablet (`768px`), and mobile (`375px`).\n(no newline at end of file)"}
5: {"step_index":4,"source":"MODEL","type":"GENERIC","status":"DONE","created_at":"2026-11-30T11:09:31Z","content":"Created At: 2026-11-30T16:09:31+05:00\nCompleted At: 2026-11-30T16:09:41+05:00\nCreated At: 2026-11-30T16:09:31+05:00\nCompleted At: 2026-11-30T16:09:41+05:00\nShowing lines 1-800 of 1423\n1: /* ==============================================================================\n2:    TechVault - Gaming Gear & PC Parts E-Commerce Platform\n3:    css/style.css - Global Master Stylesheet & Design System\n4:    ==============================================================================\n5:    Theme: Minimalist Light Shopify Aesthetic\n6:    Author: Member 1 (Frontend Lead)\n7:    Universally reusable across all 15 project pages.\n8:    ============================================================================== */\n9: \n10: /* -------------------------------------------------------------------------- */\n11: /* 1. GOOGLE FONTS IMPORT                                                     */\n12: /* -------------------------------------------------------------------------- */\n13: @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap');\n14: \n15: /* -------------------------------------------------------------------------- */\n16: /* 2. DESIGN TOKENS & CSS CUSTOM PROPERTIES                                   */\n17: /* -------------------------------------------------------------------------- */\n18: :root {\n19:   /* Brand Identity & Primary Accents (Refined Cobalt/Indigo) */\n20:   --primary-color: #2563EB;\n21:   --primary-hover: #1D4ED8;\n22:   --primary-active: #1E40AF;\n23:   --primary-subtle: #EFF6FF;\n24:   --primary-border: #BFDBFE;\n25: \n26:   /* Surfaces & Backgrounds (Crisp White & Minimalist Cool Grays) */\n27:   --bg-primary: #FFFFFF;\n28:   --bg-secondary: #F8FAFC;\n29:   --bg-tertiary: #F1F5F9;\n30:   --bg-subtle: #F9FAFB;\n31:   --bg-surface: #FFFFFF;\n32: \n33:   /* Borders & Dividers */\n34:   --border-light: #E2E8F0;\n35:   --border-medium: #CBD5E1;\n36:   --border-dark: #94A3B8;\n37: \n38:   /* Typography Colors (Slate Hierarchy) */\n39:   --text-primary: #0F172A;   /* Deep Slate Charcoal */\n40:   --text-secondary: #334155; /* Slate Body */\n41:   --text-muted: #64748B;     /* Muted Slate Subtext */\n42:   --text-light: #94A3B8;     /* Inactive / Placeholder */\n43:   --text-white: #FFFFFF;\n44: \n45:   /* Semantic Feedback Colors */\n46:   --color-success: #10B981;\n47:   --color-success-bg: #ECFDF5;\n48:   --color-success-border: #A7F3D0;\n49:   --color-warning: #F59E0B;\n50:   --color-warning-bg: #FFFBEB;\n51:   --color-danger: #EF4444;\n52:   --color-danger-bg: #FEF2F2;\n53:   --color-danger-border: #FECACA;\n54: \n55:   /* Typography Stacks */\n56:   --font-heading: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\n57:   --font-body: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\n58: \n59:   /* Elevation & Shadows (Gentle, modern card elevation) */\n60:   --shadow-xs: 0 1px 2px 0 rgba(15, 23, 42, 0.05);\n61:   --shadow-sm: 0 1px 3px 0 rgba(15, 23, 42, 0.08), 0 1px 2px -1px rgba(15, 23, 42, 0.05);\n62:   --shadow-md: 0 4px 6px -1px rgba(15, 23, 42, 0.07), 0 2px 4px -2px rgba(15, 23, 42, 0.05);\n63:   --shadow-lg: 0 10px 15px -3px rgba(15, 23, 42, 0.08), 0 4px 6px -4px rgba(15, 23, 42, 0.04);\n64:   --shadow-xl: 0 20px 25px -5px rgba(15, 23, 42, 0.08), 0 8px 10px -6px rgba(15, 23, 42, 0.04);\n65:   --shadow-drawer: -8px 0 24px rgba(15, 23, 42, 0.12);\n66: \n67:   /* Border Radii */\n68:   --radius-xs: 4px;\n69:   --radius-sm: 6px;\n70:   --radius-md: 10px;\n71:   --radius-lg: 14px;\n72:   --radius-xl: 20px;\n73:   --radius-full: 9999px;\n74: \n75:   /* Transitions */\n76:   --transition-fast: 150ms cubic-bezier(0.4, 0, 0.2, 1);\n77:   --transition-normal: 250ms cubic-bezier(0.4, 0, 0.2, 1);\n78:   --transition-slow: 350ms cubic-bezier(0.4, 0, 0.2, 1);\n79: \n80:   /* Layout Constants */\n81:   --container-max: 1240px;\n82:   --header-height: 72px;\n83:   --announcement-height: 38px;\n84: }\n85: \n86: /* -------------------------------------------------------------------------- */\n87: /* 3. MODERN CSS RESET & BASE STYLES                                          */\n88: /* -------------------------------------------------------------------------- */\n89: *, *::before, *::after {\n90:   box-sizing: border-box;\n91:   margin: 0;\n92:   padding: 0;\n93: }\n94: \n95: html {\n96:   font-size: 16px;\n97:   scroll-behavior: smooth;\n98:   -webkit-font-smoothing: antialiased;\n99:   -moz-osx-font-smoothing: grayscale;\n100: }\n101: \n102: body {\n103:   font-family: var(--font-body);\n104:   background-color: var(--bg-primary);\n105:   color: var(--text-secondary);\n106:   line-height: 1.6;\n107:   overflow-x: hidden;\n108:   min-height: 100vh;\n109:   display: flex;\n110:   flex-direction: column;\n111: }\n112: \n113: img, svg, video {\n114:   display: block;\n115:   max-width: 100%;\n116:   height: auto;\n117: }\n118: \n119: a {\n120:   color: inherit;\n121:   text-decoration: none;\n122:   transition: color var(--transition-fast);\n123: }\n124: \n125: button, input, select, textarea {\n126:   font-family: inherit;\n127:   font-size: inherit;\n128:   color: inherit;\n129:   border: none;\n130:   background: none;\n131:   outline: none;\n132: }\n133: \n134: button {\n135:   cursor: pointer;\n136: }\n137: \n138: ul, ol {\n139:   list-style: none;\n140: }\n141: \n142: /* -------------------------------------------------------------------------- */\n143: /* 4. TYPOGRAPHY HIERARCHY                                                    */\n144: /* -------------------------------------------------------------------------- */\n145: h1, h2, h3, h4, h5, h6 {\n146:   font-family: var(--font-heading);\n147:   color: var(--text-primary);\n148:   font-weight: 700;\n149:   line-height: 1.25;\n150:   letter-spacing: -0.02em;\n151: }\n152: \n153: h1 { font-size: 2.75rem; }\n154: h2 { font-size: 2rem; }\n155: h3 { font-size: 1.45rem; }\n156: h4 { font-size: 1.15rem; }\n157: h5 { font-size: 1rem; }\n158: h6 { font-size: 0.875rem; }\n159: \n160: p {\n161:   color: var(--text-secondary);\n162:   font-size: 0.975rem;\n163: }\n164: \n165: .text-muted {\n166:   color: var(--text-muted);\n167: }\n168: \n169: .text-accent {\n170:   color: var(--primary-color);\n171: }\n172: \n173: /* -------------------------------------------------------------------------- */\n174: /* 5. REUSABLE CONTAINER & GRID SYSTEM                                        */\n175: /* -------------------------------------------------------------------------- */\n176: .container {\n177:   width: 100%;\n178:   max-width: var(--container-max);\n179:   margin-left: auto;\n180:   margin-right: auto;\n181:   padding-left: 1.5rem;\n182:   padding-right: 1.5rem;\n183: }\n184: \n185: .section {\n186:   padding-top: 5rem;\n187:   padding-bottom: 5rem;\n188: }\n189: \n190: .section-alt {\n191:   background-color: var(--bg-secondary);\n192:   border-top: 1px solid var(--border-light);\n193:   border-bottom: 1px solid var(--border-light);\n194: }\n195: \n196: .section-header {\n197:   text-align: center;\n198:   max-width: 680px;\n199:   margin: 0 auto 3.5rem auto;\n200: }\n201: \n202: .section-tag {\n203:   display: inline-flex;\n204:   align-items: center;\n205:   gap: 0.4rem;\n206:   background-color: var(--primary-subtle);\n207:   color: var(--primary-color);\n208:   font-size: 0.8rem;\n209:   font-weight: 600;\n210:   text-transform: uppercase;\n211:   letter-spacing: 0.06em;\n212:   padding: 0.35rem 0.85rem;\n213:   border-radius: var(--radius-full);\n214:   margin-bottom: 0.85rem;\n215:   border: 1px solid var(--primary-border);\n216: }\n217: \n218: .section-title {\n219:   margin-bottom: 0.85rem;\n220: }\n221: \n222: .section-subtitle {\n223:   color: var(--text-muted);\n224:   font-size: 1.05rem;\n225: }\n226: \n227: /* -------------------------------------------------------------------------- */\n228: /* 6. BUTTONS & INTERACTIVE ELEMENTS                                          */\n229: /* -------------------------------------------------------------------------- */\n230: .btn {\n231:   display: inline-flex;\n232:   align-items: center;\n233:   justify-content: center;\n234:   gap: 0.5rem;\n235:   font-weight: 600;\n236:   font-size: 0.925rem;\n237:   padding: 0.75rem 1.4rem;\n238:   border-radius: var(--radius-md);\n239:   transition: all var(--transition-normal);\n240:   text-align: center;\n241:   white-space: nowrap;\n242: }\n243: \n244: .btn:active {\n245:   transform: translateY(1px);\n246: }\n247: \n248: .btn-primary {\n249:   background-color: var(--primary-color);\n250:   color: var(--text-white);\n251:   box-shadow: 0 2px 4px rgba(37, 99, 235, 0.2);\n252: }\n253: \n254: .btn-primary:hover {\n255:   background-color: var(--primary-hover);\n256:   color: var(--text-white);\n257:   box-shadow: 0 4px 8px rgba(37, 99, 235, 0.3);\n258: }\n259: \n260: .btn-secondary {\n261:   background-color: var(--bg-secondary);\n262:   color: var(--text-primary);\n263:   border: 1px solid var(--border-light);\n264: }\n265: \n266: .btn-secondary:hover {\n267:   background-color: var(--bg-tertiary);\n268:   border-color: var(--border-medium);\n269: }\n270: \n271: .btn-outline {\n272:   background-color: transparent;\n273:   color: var(--primary-color);\n274:   border: 1.5px solid var(--primary-color);\n275: }\n276: \n277: .btn-outline:hover {\n278:   background-color: var(--primary-subtle);\n279:   border-color: var(--primary-hover);\n280:   color: var(--primary-hover);\n281: }\n282: \n283: .btn-sm {\n284:   font-size: 0.825rem;\n285:   padding: 0.45rem 0.9rem;\n286:   border-radius: var(--radius-sm);\n287: }\n288: \n289: .btn-lg {\n290:   font-size: 1rem;\n291:   padding: 0.9rem 1.8rem;\n292:   border-radius: var(--radius-md);\n293: }\n294: \n295: .btn-block {\n296:   width: 100%;\n297: }\n298: \n299: .btn-icon {\n300:   width: 40px;\n301:   height: 40px;\n302:   padding: 0;\n303:   border-radius: var(--radius-full);\n304:   display: inline-flex;\n305:   align-items: center;\n306:   justify-content: center;\n307:   color: var(--text-secondary);\n308:   transition: all var(--transition-fast);\n309: }\n310: \n311: .btn-icon:hover {\n312:   background-color: var(--bg-secondary);\n313:   color: var(--primary-color);\n314: }\n315: \n316: /* -------------------------------------------------------------------------- */\n317: /* 7. BADGES & PILLS                                                          */\n318: /* -------------------------------------------------------------------------- */\n319: .badge {\n320:   display: inline-flex;\n321:   align-items: center;\n322:   gap: 0.3rem;\n323:   font-size: 0.75rem;\n324:   font-weight: 600;\n325:   padding: 0.25rem 0.65rem;\n326:   border-radius: var(--radius-full);\n327: }\n328: \n329: .badge-sale {\n330:   background-color: #FEE2E2;\n331:   color: #DC2626;\n332:   border: 1px solid #FECACA;\n333: }\n334: \n335: .badge-new {\n336:   background-color: #E0E7FF;\n337:   color: #4338CA;\n338:   border: 1px solid #C7D2FE;\n339: }\n340: \n341: .badge-top {\n342:   background-color: #FEF3C7;\n343:   color: #B45309;\n344:   border: 1px solid #FDE68A;\n345: }\n346: \n347: .badge-stock {\n348:   background-color: var(--color-success-bg);\n349:   color: var(--color-success);\n350:   border: 1px solid var(--color-success-border);\n351: }\n352: \n353: /* -------------------------------------------------------------------------- */\n354: /* 8. SHARED ANNOUNCEMENT BAR                                                 */\n355: /* -------------------------------------------------------------------------- */\n356: .announcement-bar {\n357:   background-color: var(--text-primary);\n358:   color: #F8FAFC;\n359:   font-size: 0.825rem;\n360:   font-weight: 500;\n361:   min-height: var(--announcement-height);\n362:   display: flex;\n363:   align-items: center;\n364:   position: relative;\n365:   z-index: 50;\n366:   padding: 0.35rem 1rem;\n367: }\n368: \n369: .announcement-bar .container {\n370:   display: flex;\n371:   align-items: center;\n372:   justify-content: space-between;\n373: }\n374: \n375: .announcement-text {\n376:   margin: 0 auto;\n377:   text-align: center;\n378:   display: flex;\n379:   align-items: center;\n380:   gap: 0.5rem;\n381: }\n382: \n383: .announcement-badge {\n384:   background-color: var(--primary-color);\n385:   color: #FFFFFF;\n386:   font-size: 0.7rem;\n387:   font-weight: 700;\n388:   text-transform: uppercase;\n389:   padding: 0.15rem 0.5rem;\n390:   border-radius: var(--radius-full);\n391:   letter-spacing: 0.05em;\n392: }\n393: \n394: .announcement-contact {\n395:   display: flex;\n396:   align-items: center;\n397:   gap: 1.25rem;\n398:   font-size: 0.775rem;\n399:   color: #94A3B8;\n400: }\n401: \n402: .announcement-contact a:hover {\n403:   color: #FFFFFF;\n404: }\n405: \n406: /* -------------------------------------------------------------------------- */\n407: /* 9. SHARED HEADER & STICKY NAVBAR                                           */\n408: /* -------------------------------------------------------------------------- */\n409: .site-header {\n410:   position: sticky;\n411:   top: 0;\n412:   background-color: rgba(255, 255, 255, 0.98);\n413:   backdrop-filter: blur(12px);\n414:   -webkit-backdrop-filter: blur(12px);\n415:   border-bottom: 1px solid var(--border-light);\n416:   z-index: 100;\n417:   box-shadow: 0 1px 3px rgba(15, 23, 42, 0.04);\n418: }\n419: \n420: .navbar {\n421:   height: var(--header-height);\n422:   display: flex;\n423:   align-items: center;\n424:   justify-content: space-between;\n425:   gap: 1.5rem;\n426: }\n427: \n428: /* Brand Logo Layout */\n429: .brand-logo-link {\n430:   display: flex;\n431:   align-items: center;\n432:   gap: 0.75rem;\n433:   text-decoration: none;\n434: }\n435: \n436: .brand-logo-image {\n437:   height: 42px;\n438:   width: auto;\n439:   max-width: 170px;\n440:   object-fit: contain;\n441:   transition: opacity var(--transition-fast), transform var(--transition-fast);\n442: }\n443: \n444: .brand-logo-link:hover .brand-logo-image {\n445:   transform: translateY(-1px);\n446: }\n447: \n448: /* Hide fallback typography when the logo image renders cleanly */\n449: .brand-logo-link .brand-logo-image:not([style*=\"display: none\"]) ~ .brand-text-fallback {\n450:   display: none;\n451: }\n452: \n453: .brand-text-fallback {\n454:   display: flex;\n455:   flex-direction: column;\n456: }\n457: \n458: .brand-title {\n459:   font-family: var(--font-heading);\n460:   font-weight: 800;\n461:   font-size: 1.45rem;\n462:   color: var(--text-primary);\n463:   line-height: 1.1;\n464:   letter-spacing: -0.03em;\n465: }\n466: \n467: .brand-title span {\n468:   color: var(--primary-color);\n469: }\n470: \n471: .brand-sub {\n472:   font-size: 0.675rem;\n473:   font-weight: 600;\n474:   color: var(--text-muted);\n475:   text-transform: uppercase;\n476:   letter-spacing: 0.08em;\n477: }\n478: \n479: /* Navigation Links */\n480: .nav-menu {\n481:   display: flex;\n482:   align-items: center;\n483:   gap: 1.75rem;\n484: }\n485: \n486: .nav-item {\n487:   position: relative;\n488: }\n489: \n490: .nav-link {\n491:   font-family: var(--font-heading);\n492:   font-weight: 600;\n493:   font-size: 0.925rem;\n494:   color: var(--text-primary);\n495:   padding: 0.5rem 0.25rem;\n496:   display: flex;\n497:   align-items: center;\n498:   gap: 0.35rem;\n499:   transition: color var(--transition-fast);\n500:   position: relative;\n501: }\n502: \n503: .nav-link:hover,\n504: .nav-link.active {\n505:   color: var(--primary-color);\n506: }\n507: \n508: .nav-link.active::after {\n509:   content: '';\n510:   position: absolute;\n511:   bottom: 0;\n512:   left: 0;\n513:   right: 0;\n514:   height: 2px;\n515:   background-color: var(--primary-color);\n516:   border-radius: var(--radius-full);\n517: }\n518: \n519: /* Dropdown Menu (Shop) */\n520: .has-dropdown:hover .dropdown-menu,\n521: .has-dropdown:focus-within .dropdown-menu {\n522:   opacity: 1;\n523:   visibility: visible;\n524:   transform: translateY(0);\n525: }\n526: \n527: .dropdown-arrow {\n528:   transition: transform var(--transition-fast);\n529: }\n530: \n531: .has-dropdown:hover .dropdown-arrow {\n532:   transform: rotate(180deg);\n533: }\n534: \n535: .dropdown-menu {\n536:   position: absolute;\n537:   top: 100%;\n538:   left: 0;\n539:   min-width: 250px;\n540:   background-color: var(--bg-surface);\n541:   border: 1px solid var(--border-light);\n542:   border-radius: var(--radius-lg);\n543:   box-shadow: var(--shadow-xl);\n544:   padding: 0.75rem 0;\n545:   opacity: 0;\n546:   visibility: hidden;\n547:   transform: translateY(8px);\n548:   transition: all var(--transition-normal);\n549:   z-index: 110;\n550: }\n551: \n552: .dropdown-item {\n553:   display: flex;\n554:   align-items: center;\n555:   gap: 0.75rem;\n556:   padding: 0.65rem 1.25rem;\n557:   font-size: 0.875rem;\n558:   font-weight: 500;\n559:   color: var(--text-secondary);\n560:   transition: background-color var(--transition-fast), color var(--transition-fast);\n561: }\n562: \n563: .dropdown-item:hover {\n564:   background-color: var(--bg-secondary);\n565:   color: var(--primary-color);\n566: }\n567: \n568: .dropdown-item svg {\n569:   color: var(--text-muted);\n570:   transition: color var(--transition-fast);\n571: }\n572: \n573: .dropdown-item:hover svg {\n574:   color: var(--primary-color);\n575: }\n576: \n577: /* Header Action Controls (Search, Account, Cart) */\n578: .nav-actions {\n579:   display: flex;\n580:   align-items: center;\n581:   gap: 0.65rem;\n582: }\n583: \n584: .nav-action-btn {\n585:   width: 42px;\n586:   height: 42px;\n587:   border-radius: var(--radius-full);\n588:   display: inline-flex;\n589:   align-items: center;\n590:   justify-content: center;\n591:   color: var(--text-primary);\n592:   border: 1px solid transparent;\n593:   transition: all var(--transition-fast);\n594:   position: relative;\n595: }\n596: \n597: .nav-action-btn:hover {\n598:   background-color: var(--bg-secondary);\n599:   border-color: var(--border-light);\n600:   color: var(--primary-color);\n601: }\n602: \n603: .cart-btn {\n604:   position: relative;\n605: }\n606: \n607: .cart-count-badge {\n608:   position: absolute;\n609:   top: 4px;\n610:   right: 4px;\n611:   background-color: var(--primary-color);\n612:   color: var(--text-white);\n613:   font-size: 0.7rem;\n614:   font-weight: 700;\n615:   min-width: 19px;\n616:   height: 19px;\n617:   padding: 0 4px;\n618:   border-radius: var(--radius-full);\n619:   display: flex;\n620:   align-items: center;\n621:   justify-content: center;\n622:   border: 2px solid var(--bg-primary);\n623:   box-shadow: var(--shadow-xs);\n624:   transition: transform var(--transition-fast);\n625: }\n626: \n627: .cart-count-badge.bump {\n628:   animation: badgeBump 300ms cubic-bezier(0.175, 0.885, 0.32, 1.275);\n629: }\n630: \n631: @keyframes badgeBump {\n632:   0% { transform: scale(1); }\n633:   50% { transform: scale(1.35); }\n634:   100% { transform: scale(1); }\n635: }\n636: \n637: /* Mobile Hamburger Toggle */\n638: .mobile-menu-toggle {\n639:   display: none;\n640:   width: 42px;\n641:   height: 42px;\n642:   border-radius: var(--radius-md);\n643:   border: 1px solid var(--border-light);\n644:   align-items: center;\n645:   justify-content: center;\n646:   color: var(--text-primary);\n647: }\n648: \n649: /* -------------------------------------------------------------------------- */\n650: /* 10. REUSABLE SLIDE-OVER CART DRAWER                                        */\n651: /* -------------------------------------------------------------------------- */\n652: .cart-drawe
``````
</details>

### Assistant Turn [Step 72 | 2026-11-30T11:46:15Z]

**Tool Calls:**
- `read_file`: `{"EndLine":140,"Path":"C:\\Users\\Nadeem Iqbal\\Downloads\\TechVault-Website\\TechVault-Website\\docs\\ai-logs\\26i-3147\\session-01.md","StartLine":61}`

<details><summary>System Notification [Step 73 | 2026-11-30T11:46:21Z]</summary>

``````
Created At: 2026-11-30T16:46:21+05:00
Completed At: 2026-11-30T16:46:21+05:00
Created At: 2026-11-30T16:46:21+05:00
Completed At: 2026-11-30T16:46:21+05:00
Showing lines 61-140 of 3344
61: Task: fd12f4d8-b6d8-47c9-9337-1207705b9d64/task-2
62: Status: DONE
63: Log: file:///C:/Users/Saad/.gemini/antigravity-cli/brain/fd12f4d8-b6d8-47c9-9337-1207705b9d64/.system_generated/tasks/task-2.log
64: Log output:
65: <truncated 3 lines>
66: ult-Website\index.html            
67: C:\Users\Saad\Desktop\TechVault-Website\README.md             
68: C:\Users\Saad\Desktop\TechVault-Website\assets\images\logo.png
69: C:\Users\Saad\Desktop\TechVault-Website\css\pages.css         
70: C:\Users\Saad\Desktop\TechVault-Website\css\style.css         
71: C:\Users\Saad\Desktop\TechVault-Website\js\data.js            
72: C:\Users\Saad\Desktop\TechVault-Website\js\main.js            
73: C:\Users\Saad\Desktop\TechVault-Website\pages\about.html      
74: C:\Users\Saad\Desktop\TechVault-Website\pages\contact.html    
75: C:\Users\Saad\Desktop\TechVault-Website\pages\gpus.html       
76: C:\Users\Saad\Desktop\TechVault-Website\pages\login.html      
77: C:\Users\Saad\Desktop\TechVault-Website\pages\monitors.html   
78: C:\Users\Saad\Desktop\TechVault-Website\pages\pc-builder.html 
79: C:\Users\Saad\Desktop\TechVault-Website\pages\peripherals.html
80: C:\Users\Saad\Desktop\TechVault-Website\pages\processors.html 
81: C:\Users\Saad\Desktop\TechVault-Website\assets\images         
82: 
83: 
84: 
85: Last progress: 1s ago
86: 
87: ```
88: </details>
89: 
90: <details><summary>System Notification [Step 5]</summary>
91: 
92: ```
93: The following is a <SYSTEM_MESSAGE> not actually sent by the user. It is provided by the system as important information to pay attention to.
94: 
95: <SYSTEM_MESSAGE>
96: [Message] timestamp=2026-11-21T06:03:06Z sender=fd12f4d8-b6d8-47c9-9337-1207705b9d64/task-2 priority=MESSAGE_PRIORITY_HIGH content=Task id "fd12f4d8-b6d8-47c9-9337-1207705b9d64/task-2" finished with result:
97: Command exited with code 0.
98: 
99: Command output:
100: 
101: FullName                                                      
102: --------                                                      
103: C:\Users\Saad\Desktop\TechVault-Website\index.html            
104: C:\Users\Saad\Desktop\TechVault-Website\README.md             
105: C:\Users\Saad\Desktop\TechVault-Website\assets\images\logo.png
106: C:\Users\Saad\Desktop\TechVault-Website\css\pages.css         
107: C:\Users\Saad\Desktop\TechVault-Website\css\style.css         
108: C:\Users\Saad\Desktop\TechVault-Website\js\data.js            
109: C:\Users\Saad\Desktop\TechVault-Website\js\main.js            
110: C:\Users\Saad\Desktop\TechVault-Website\pages\about.html      
111: C:\Users\Saad\Desktop\TechVault-Website\pages\contact.html    
112: C:\Users\Saad\Desktop\TechVault-Website\pages\gpus.html       
113: C:\Users\Saad\Desktop\TechVault-Website\pages\login.html      
114: C:\Users\Saad\Desktop\TechVault-Website\pages\monitors.html   
115: C:\Users\Saad\Desktop\TechVault-Website\pages\pc-builder.html 
116: C:\Users\Saad\Desktop\TechVault-Website\pages\peripherals.html
117: C:\Users\Saad\Desktop\TechVault-Website\pages\processors.html 
118: C:\Users\Saad\Desktop\TechVault-Website\assets\images         
119: 
120: 
121: 
122: Log: file:///C:/Users/Saad/.gemini/antigravity-cli/brain/fd12f4d8-b6d8-47c9-9337-1207705b9d64/.system_generated/tasks/task-2.log
123: </SYSTEM_MESSAGE>
124: ```
125: </details>
126: 
127: <details><summary>System Notification [Step 6]</summary>
128: 
129: ```
130: The following is a <SYSTEM_MESSAGE> not actually sent by the user. It is provided by the system as important information to pay attention to.
131: 
132: <SYSTEM_MESSAGE>
133: Reminder: work efficiently. In this turn, issue in parallel every independent search, read and edit or write you need next. Never one call per turn; never repeat a search or re-read content you already know that hasn't changed. Working efficiently never means skipping checks to save turns; verify in one command after your last edit and don't re-run passing tests or diffs without new edits.
134: </SYSTEM_MESSAGE>
135: ```
136: </details>
137: 
138: ### 🤖 Assistant Turn [Step 7 | 2026-11-21T06:03:08Z]
139: 
140: **Tool Calls:**
``````
</details>

### Assistant Turn [Step 74 | 2026-11-30T11:46:22Z]

**Tool Calls:**
- `run_command`: `{"CommandLine":"$convId = \"23021385-6932-45fb-9501-dfdc9a1527d7\"\n$srcJsonl = \"C:\\Users\\Nadeem Iqbal\\.gemini\\antigravity-cli\\brain\\$convId\\.system_generated\\logs\\transcript_full.jsonl\"\n$outDir = \"C:\\Users\\Nadeem Iqbal\\Downloads\\TechVault-Website\\TechVault-Website\\docs\\ai-logs\\26i-3118\"\n$outMd = Join-Path $outDir \"session-01.md\"\n\nNew-Item -ItemType Directory -Path $outDir -Force | Out-Null\n\n$lines = Get-Content -Path $srcJsonl -Encoding UTF8\n$steps = @()\nforeach ($ln in $lines) {\n  if ([string]::IsNullOrWhiteSpace($ln)) { continue }\n  $steps += ($ln | ConvertFrom-Json)\n}\n\n$sb = New-Object System.Text.StringBuilder\n$null = $sb.AppendLine(\"# Antigravity AI Session Transcript — Session 01\")\n$null = $sb.AppendLine(\"\")\n$null = $sb.AppendLine(\"- **Conversation ID:** ``$convId``\")\n$null = $sb.AppendLine(\"- **Student / Roll Tag:** ``26i-3118``\")\n$null = $sb.AppendLine(\"- **Workspace Directory:** ``C:\\Users\\Nadeem Iqbal\\Downloads\\TechVault-Website\\TechVault-Website``\")\n$null = $sb.AppendLine(\"- **CLI Local Log Source:** ``$srcJsonl``\")\n$null = $sb.AppendLine(\"- **Export Date:** 2026-11-30\")\n$null = $sb.AppendLine(\"- **Total Interaction Steps:** $($steps.Count)\")\n$null = $sb.AppendLine(\"\")\n$null = $sb.AppendLine(\"---\")\n$null = $sb.AppendLine(\"\")\n\n$userNum = 0\nforeach ($s in $steps) {\n  $idx = $s.step_index\n  $ts = $s.created_at\n  $type = $s.type\n  $src = $s.source\n\n  if ($type -eq \"USER_INPUT\") {\n    $userNum++\n    $null = $sb.AppendLine(\"## User Prompt #$userNum [Step $idx | $ts]\")\n    $null = $sb.AppendLine(\"\")\n    $null = $sb.AppendLine(\u0027``````markdown\u0027)\n    $null = $sb.AppendLine($s.content)\n    $null = $sb.AppendLine(\u0027``````\u0027)\n    $null = $sb.AppendLine(\"\")\n    $null = $sb.AppendLine(\"---\")\n    $null = $sb.AppendLine(\"\")\n  }\n  elseif ($type -eq \"PLANNER_RESPONSE\") {\n    $null = $sb.AppendLine(\"### Assistant Turn [Step $idx | $ts]\")\n    $null = $sb.AppendLine(\"\")\n    if ($s.content) {\n      $null = $sb.AppendLine($s.content)\n      $null = $sb.AppendLine(\"\")\n    }\n    if ($s.tool_calls -and $s.tool_calls.Count -gt 0) {\n      $null = $sb.AppendLine(\"**Tool Calls:**\")\n      foreach ($tc in $s.tool_calls) {\n        $argsJson = ($tc.args | ConvertTo-Json -Depth 10 -Compress)\n        $null = $sb.AppendLine(\"- ``$($tc.name)``: ``$argsJson``\")\n      }\n      $null = $sb.AppendLine(\"\")\n    }\n  }\n  elseif ($src -eq \"SYSTEM\" -or ($s.content -and $s.content -match \u0027\u003cSYSTEM_MESSAGE\u003e\u0027)) {\n    $null = $sb.AppendLine(\"\u003cdetails\u003e\u003csummary\u003eSystem Notification [Step $idx | $ts]\u003c/summary\u003e\")\n    $null = $sb.AppendLine(\"\")\n    $null = $sb.AppendLine(\u0027``````\u0027)\n    $null = $sb.AppendLine($s.content)\n    $null = $sb.AppendLine(\u0027``````\u0027)\n    $null = $sb.AppendLine(\"\u003c/details\u003e\")\n    $null = $sb.AppendLine(\"\")\n  }\n  else {\n    $null = $sb.AppendLine(\"\u003cdetails\u003e\u003csummary\u003eStep $idx ($type) Details\u003c/summary\u003e\")\n    $null = $sb.AppendLine(\"\")\n    $null = $sb.AppendLine(\u0027``````\u0027)\n    if ($s.content) {\n      $null = $sb.AppendLine($s.content)\n    } else {\n      $null = $sb.AppendLine(($s | ConvertTo-Json -Depth 10))\n    }\n    $null = $sb.AppendLine(\u0027``````\u0027)\n    $null = $sb.AppendLine(\"\u003c/details\u003e\")\n    $null = $sb.AppendLine(\"\")\n  }\n}\n\n[System.IO.File]::WriteAllText($outMd, $sb.ToString(), [System.Text.UTF8Encoding]::new($false))\nGet-Item $outMd | Select-Object FullName, Length, LastWriteTime","WaitMsBeforeAsync":10000,"toolSummary":"Export full transcript to session-01.md"}`

