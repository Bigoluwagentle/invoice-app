# Invoice Management App — HNG14 Stage 2

A fully responsive Invoice Management Application built with React.

## Live Demo
<!-- Add your Vercel/Netlify link here after deploying -->

## GitHub
<!-- Add your repo link here -->

---

## Setup Instructions

1. **Clone the repo**
   ```bash
   git clone <your-repo-url>
   cd invoice-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Build for production**
   ```bash
   npm run build
   ```

---

## Architecture

```
src/
├── components/         # Reusable UI components
│   ├── Sidebar         # Navigation + theme toggle
│   ├── StatusBadge     # Paid / Pending / Draft badge
│   ├── InvoiceCard     # Single invoice row in list
│   ├── FilterDropdown  # Checkbox filter by status
│   ├── DeleteModal     # Confirmation modal
│   └── InvoiceForm     # Create / Edit form with validation
│
├── pages/              # Route-level page components
│   ├── InvoiceList     # Home — shows all invoices
│   └── InvoiceDetail   # Single invoice view
│
├── context/
│   ├── ThemeContext     # Dark / light mode state
│   └── InvoiceContext  # Global invoice CRUD state
│
├── data/
│   └── invoices.js     # Seed data (5 sample invoices)
│
└── styles/
    ├── global.css      # Reset + body classes
    └── theme.css       # Reusable dark/light helpers
    └── DeleteModal.css       # DeleteModal.jsx
    └── FilterDropdown.css       # FilterDropdown
    └── InvoiceCard.css       # InvoiceCard
    └── InvoiceDetail.css       # InvoiceDetail
    └── InvoiceForm.css       # InvoiceForm
    └── InvoiceList.css       # invoiceList
    └── Sidebar.css       # Sidebar
    └── StatusBadge.css       # StatusBadge
    
```

---

## Features

- **CRUD** — Create, read, update, delete invoices
- **Draft saving** — Save incomplete invoices as drafts
- **Mark as Paid** — Move pending invoices to paid
- **Filter by status** — All, Draft, Pending, Paid
- **Light / Dark mode** — Toggle persists via localStorage
- **Form validation** — Required fields, email format, positive numbers
- **Delete confirmation modal** — With ESC + focus trap
- **Responsive** — Mobile (320px+), Tablet (768px+), Desktop (1024px+)
- **Data persistence** — localStorage keeps data across page reloads

---

## Trade-offs

- Used **localStorage** instead of a backend/IndexedDB for simplicity and speed. For a production app, a real database (Supabase, Firebase, or a Node/Express API) would be better.
- CSS is plain per-component files — no preprocessors or CSS-in-JS. Keeps it simple and readable.
- No animation library — transitions are pure CSS for performance.

---

## Accessibility Notes

- All form inputs have `<label>` elements with `htmlFor`
- Buttons are all `<button>` elements
- DeleteModal traps focus and closes on ESC key
- Invoice cards are keyboard navigable (Enter to open)
- Status badges have good color contrast (WCAG AA)
- Semantic HTML used throughout (`<nav>`, `<main>`, `<section>`, `<address>`, `<table>`)
- `aria-label` on icon-only buttons
- `role="dialog"` and `aria-modal="true"` on modal and form panel

---

## Improvements Beyond Requirements

- Seed data pre-loaded on first visit so the app doesn't look empty
- Invoice ID auto-generated (2 letters + 4 digits format)
- Payment due date auto-calculated from creation date + payment terms
- Editing a draft moves it to "pending" status on save
- Empty state shown when no invoices match the active filter