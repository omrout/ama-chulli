# AMA CHULLI (ଆମ ଚୁଲି) – Premium Odia Cloud Kitchen Website

**Tagline:** *"The Taste of Our Roots."* — *"ଆମ ମାଟିର ସ୍ୱାଦ, ଆମ ଚୁଲିରୁ।"*

A responsive, modern React + TypeScript + Tailwind CSS web application for **AMA CHULLI**, an authentic homestyle Odia cloud kitchen brand featuring an interactive filterable menu, persistent shopping cart, PIN-code serviceability checker, and WhatsApp order generation.

---

## Tech Stack

- **React 19** + **TypeScript**
- **Vite** (build & dev server)
- **Tailwind CSS v4**
- **React Router DOM v7** (8 dedicated routes)
- **Lucide React** (icons)
- **Vitest** + **React Testing Library** (unit & integration tests)

---

## Running Locally

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Start the development server**
   ```bash
   npm run dev
   ```
   Open the local URL shown in your terminal (typically `http://localhost:5173`).

3. **Run automated tests**
   ```bash
   npm test
   ```

4. **Create a production build**
   ```bash
   npm run build
   ```
   Preview the production build locally:
   ```bash
   npm run preview
   ```

---

## Configuration Guide

All owner-editable settings are centralized in two files so you never have to dig through UI components.

### 1. Menu Prices & Dishes (`src/data/menu.ts`)
- Every menu item in `MENU_ITEMS` and `THALI_SPECIALS` includes `samplePriceInr` (clearly marked as sample MVP pricing).
- Update `samplePriceInr`, `description`, `servingNote`, `isBestseller`, `isTodaysSpecial`, or `isCustomerFavourite` directly in `src/data/menu.ts`.

### 2. Business Phone Number (WhatsApp Ordering) (`src/config/businessConfig.ts`)
Update `BUSINESS_CONFIG.whatsapp.phoneNumber` with your active WhatsApp Business number including country code (no `+` or spaces):
```ts
whatsapp: {
  phoneNumber: '919876543210',
  displayPlaceholder: '+91 98765 43210',
  isConfigured: true,
},
```
Also update `BUSINESS_CONFIG.contact` (`phoneDisplay`, `email`, `kitchenAddress`, `operatingHours`, `instagramHandle`) and `BUSINESS_CONFIG.payment.upiPlaceholderId`.

### 3. Delivery Charges, Minimum Order & Estimated Time (`src/config/businessConfig.ts`)
Edit `BUSINESS_CONFIG.delivery`:
- `estimatedDeliveryTime`: e.g., `'35–45 mins'`
- `minimumOrderAmount`: minimum subtotal in INR (e.g., `199`)
- `deliveryCharge`: flat delivery fee in INR (e.g., `40`)
- `freeDeliveryAbove`: subtotal threshold for free delivery (e.g., `699`)
- `taxRatePercent`: applicable tax percentage (e.g., `5`)

### 4. Serviceable PIN Codes (`src/config/businessConfig.ts`)
Add or remove local PIN codes in `BUSINESS_CONFIG.delivery.serviceablePinCodes`:
```ts
serviceablePinCodes: [
  { pinCode: '751001', areaName: 'Unit 1 / Bapuji Nagar / Master Canteen' },
  { pinCode: '751007', areaName: 'Saheed Nagar / Vani Vihar' },
  // Add more local serviceable PIN codes here
],
```

---

## GitHub Pages Hosting (`main` + `website` branches)

This repository uses two branches:
- `main`: Full source code, assets, tests, and GitHub Actions workflow.
- `website`: Built static site (`dist/` output) for GitHub Pages hosting.

### Initial / Automatic Setup
1. In GitHub repository **Settings → Pages**:
   - **Source**: `Deploy from a branch`
   - **Branch**: `website` / `(root)`
2. Whenever changes are pushed to `main`, [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) automatically runs tests, builds the static bundle with root `/` base path (for custom domain `amachuli.in` via `public/CNAME`), and publishes `dist/` to the `website` branch.

### Manual Publish to `website` Branch
If you want to publish a local build manually:
```bash
npm run build
touch dist/.nojekyll
git subtree split --prefix dist -b website-tmp # or push dist via worktree
```

---

## Pages Included

1. **Home** (`/`) – Full-width hero, Bestsellers, Interactive Menu filter, Traditional Odia Thali, Today's Specials, Customer Favourites, Our Story, Why Choose AMA CHULLI, Delivery PIN Checker, Demo Testimonials, Social Gallery, and FAQ.
2. **Menu** (`/menu`) – Dedicated Main Course, Beverages, and Traditional Thali menu with category filtering.
3. **About Us** (`/about`) – Heritage story and brand pillars.
4. **Contact Us** (`/contact`) – Kitchen hours, configurable contact details, WhatsApp link, enquiry form, and PIN checker.
5. **Cart / Checkout** (`/checkout`) – Itemized cart management, customer delivery form, COD / UPI options, tax/delivery calculation, and WhatsApp order message generator.
6. **Privacy Policy** (`/privacy-policy`)
7. **Terms and Conditions** (`/terms`)
8. **Refund and Cancellation Policy** (`/refund-policy`)
