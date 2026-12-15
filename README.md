# Crowd Management System

A real-time crowd analytics and venue monitoring dashboard.

## Tech Stack

- **Framework**: React 19
- **Language**: TypeScript
- **Bundler**: Vite
- **Routing**: React Router v7 (with `React.lazy` + `Suspense` route/tab code-splitting)
- **Styling**: Tailwind CSS v4
- **Charts**: Recharts
- **Real-Time**: Socket.IO Client
- **Icons**: React Icons

## Getting Started

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Configure environment variables**

   Copy `.env.sample` to `.env` and set your backend API base URL:

   ```env
   VITE_API_BASE_URL=<api-base-url>
   ```

3. **Run the development server**

   ```bash
   npm run dev
   ```

## Scripts

- `npm run dev` — Start the Vite development server
- `npm run build` — Type-check with `tsc -b` and build for production
- `npm run lint` — Run `oxlint`
- `npm run preview` — Preview the production build locally

## Project Structure

```text
src/
├── components/
│   ├── crowdEntries/   # Crowd entries page and table
│   ├── modals/         # Alerts drawer modal
│   ├── overview/       # Summary cards, occupancy & demographics charts
│   ├── DashboardHeader.tsx
│   ├── LoadingFallback.tsx
│   ├── LoginForm.tsx
│   ├── PageHeader.tsx
│   ├── Pagination.tsx
│   └── Sidebar.tsx
├── constants/          # API endpoint paths
├── context/            # Auth and Modal providers
├── hooks/              # useApi, useAuth, useModal, useOverviewData, useSocket
├── pages/              # Login and Dashboard pages
└── utils/              # Time formatting and ProtectedRoute
```
