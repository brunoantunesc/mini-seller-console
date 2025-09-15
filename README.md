# Mini Seller Console

**Mini Seller Console** is a web application for managing **Leads** and **Opportunities**, allowing users to view, edit, filter, search, paginate, and convert leads into opportunities.

---

## 🚀 Features

- Initially load Leads from local JSON file
- Persists filter and sort in localStorage
- Simulated failure to showcase optimistic updates' rollbacks
- Layout responsive in both desktop and mobile
- setTimeout used to simulate loading times
- Functions separated by services/utils to let component interfaces cleaner and easier to understand

### Leads
- View a list of leads with:
  - Name, Company, Email, Score, and Status
- Pagination (10 items per page)
- Filter by Status (`New`, `Contacted`, `Qualified`)
- Search by Name or Company
- Sort by Score (ascending or descending)
- Edit lead details via a panel
- Convert lead into an opportunity
- Loading feedback (spinner) when switching pages

### Opportunities
- View opportunities generated from leads
- Pagination (10 items per page)
- Color-coded badges for **stage**:
  - Prospecting → Blue
  - Negotiation → Yellow
  - Closed Won → Green
  - Closed Lost → Red
- Loading feedback (spinner) when switching pages

### Error Messages
- Visual alerts appear at the bottom center of the screen and disappear automatically after 3 seconds

---

## 💻 Technologies

- **React** (with TypeScript)
- **TailwindCSS** for styling
- React **Hooks** (`useState`, `useEffect`, `useMemo`)
- **LocalStorage** for saving filters and pagination
- Modular component structure:
  - `LeadsList`
  - `OpportunitiesList`
  - `LeadDetailPanel`

---

## 🎨 Styling

- TailwindCSS for responsive design

- Flexible layout adapting to desktop and mobile

- Consistent colors for status and stage badges

---

## 🖥️ Run Locally

- Tested in Node v.22.14.0

- Built with Vite

### Steps:
  1. Clone the repository:
    git clone https://github.com/brunoantunesc/mini-seller-console.git
    cd mini-seller-console
  2. Install dependencies:
    npm install: Install all dependencies
  3. Start the development server:
    npm run dev: Starts the dev server.
    
  The app will be available at http://localhost:5173, which is the default Vite port