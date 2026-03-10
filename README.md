# Modern E-Commerce Platform

A clean, fast, and mobile-friendly e-commerce website built with React, Node.js, and Tailwind CSS.

## Features

- **Home Page**: Hero section, featured products, and modern UI components.
- **Product Listing**: Advanced filtering by category, search functionality, and price sorting.
- **Product Detail**: Detailed views with quantity selectors and "Add to Cart" functionality.
- **Cart Management**: Real-time cart updates using Zustand state management.
- **Checkout Flow**: Seamless checkout with order summary and shipping details.
- **Admin Dashboard**: Full CRUD (Create, Read, Update, Delete) operations for product management.
- **Modern UI**: Fully responsive design, sticky navbar, and smooth animations with Framer Motion.
- **Notifications**: Real-time feedback with React Toastify.

## Tech Stack

- **Frontend**: React (Vite), TypeScript, Tailwind CSS, Lucide Icons, Framer Motion, Zustand.
- **Backend**: Node.js, Express, Axios.
- **Storage**: JSON-based file storage (Products & Orders).

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/anshulyadav32/om.git
   cd om
   ```

2. **Setup the Backend:**
   ```bash
   cd server
   npm install
   ```

3. **Setup the Frontend:**
   ```bash
   cd ../client
   npm install
   ```

### Running the Application

1. **Start the Server:**
   From the `server` directory:
   ```bash
   npm start
   ```
   The API will be available at `http://localhost:5000`.

2. **Start the Frontend:**
   From the `client` directory:
   ```bash
   npm run dev
   ```
   The website will be available at `http://localhost:5173`.

## Admin Access

You can access the admin dashboard at `/admin` to manage your product collection.
