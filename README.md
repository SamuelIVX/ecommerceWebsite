# Ecommerce Website

A Next.js 16 demo storefront featuring Zustand-based cart management, URL-driven product filtering, and a Wix CMS backend.

This repository enforces required CI gates (Build/Lint) on all pull requests and uses Renovate for automated dependency management.

## Features

- Cookie-based OAuth user authentication via Wix Managed Auth
- Client-side cart management via Zustand synced with Wix `currentCart`
- Product search, filtering, sorting, and pagination
- Server-side rendered dynamic routes backed by Wix headless SDK
- Mobile-first responsive UI leveraging Tailwind CSS v4

*Note: This repository is a storefront and cart management demo; a checkout/payment route is intentionally not implemented.*

## Tech Stack

### Frontend
- **Next.js 16** / **React 19**
- **TypeScript**
- **Tailwind CSS**
- **Zustand** - Global state management

### Backend / Data
- **Wix CMS / SDK** - Product inventory and user authentication

## Prerequisites

- Node.js `^22.22.2 || ^24.15.0 || >=26.0.0` (CI uses 26; see `.nvmrc`)
- npm or yarn

## Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/SamuelIVX/ecommerceWebsite.git
cd ecommerceWebsite
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Environment Variables

Create a `.env.local` file in the root directory (see `.env.example`):

```env
NEXT_PUBLIC_WIX_CLIENT_ID=your_wix_client_id_here
NEXT_PUBLIC_WIX_APP_ID=your_wix_app_id_here
FEATURED_PRODUCTS_CATEGORY_ID=your_featured_category_id_here
```

### 4. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```bash
src/
├── app/              # Next.js App Router pages and globals.css
├── components/       # Shared UI and layout components
├── context/          # Client-side Wix SDK React context
├── hooks/            # Custom hooks and Zustand cart store
└── lib/              # Server Wix client and shared auth cookie constants
```
