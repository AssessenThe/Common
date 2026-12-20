# Common — Unified Workspace

A responsive React + Vite prototype bringing Projects, Clients, Finance, Hiring and Sales into one consistent workspace.

## Run locally

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

## Structure

```text
src/
├── App.jsx
├── main.jsx
├── styles.css
├── components/
│   ├── common/                 # One reusable UI component per file
│   │   ├── Alert.jsx
│   │   ├── Avatar.jsx
│   │   ├── Button.jsx
│   │   ├── Card.jsx
│   │   ├── EmptyState.jsx
│   │   ├── PageTitle.jsx
│   │   ├── SectionHeading.jsx
│   │   ├── Status.jsx
│   │   └── index.js
│   ├── layout/                 # One layout component per file
│   │   ├── Brand.jsx
│   │   ├── Breadcrumbs.jsx
│   │   ├── NavigationItem.jsx
│   │   ├── NotificationButton.jsx
│   │   ├── ProfileCard.jsx
│   │   ├── RoleSwitcher.jsx
│   │   ├── SearchTrigger.jsx
│   │   ├── SidebarNavigation.jsx
│   │   ├── Workspace.jsx
│   │   └── WorkspaceSwitcher.jsx
│   ├── Sidebar.jsx
│   └── Topbar.jsx
├── context/
│   └── AppContext.jsx
├── data/
│   └── mockData.js
├── features/
│   └── finance/
│       └── FinanceView.jsx
└── pages/
    ├── ClientCall.jsx
    ├── DesignSystem.jsx
    ├── Home.jsx
    └── Modules.jsx
```

## Roles

- **Admin:** Home, Projects, Clients, Finance, Hiring and Sales.
- **Editor:** Home, Projects and Clients.
- **Design system:** Available to both roles.

The project currently uses local mock data; it does not require a backend.

## Theme and filters

- Use the moon/sun button in the top bar to switch between light and dark themes. The selected theme is saved in `localStorage`.
- The Home priorities list can be filtered by module.
- Projects, Clients, Hiring and Sales tables include a reusable status/stage filter alongside search.
- Finance recent invoices include search and payment-status filtering.
- Reusable filter UI lives in `src/components/common/FilterMenu.jsx`; theme state lives in `src/context/AppContext.jsx` and the toggle in `src/components/layout/ThemeToggle.jsx`.
