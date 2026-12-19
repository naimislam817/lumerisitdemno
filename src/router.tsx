import { createBrowserRouter, type RouteObject } from 'react-router';
import RootLayout from './layouts/RootLayout';

export const routes: RouteObject[] = [
  {
    path: '/',
    Component: RootLayout,
    children: [
      {
        index: true,
        lazy: async () => ({ Component: (await import('./pages/HomePage')).default }),
      },
      {
        path: 'services',
        lazy: async () => ({ Component: (await import('./pages/ServicesPage')).default }),
      },
      {
        path: 'industries',
        lazy: async () => ({ Component: (await import('./pages/IndustriesPage')).default }),
      },
      {
        path: 'work',
        lazy: async () => ({ Component: (await import('./pages/WorkPage')).default }),
      },
      {
        path: 'about',
        lazy: async () => ({ Component: (await import('./pages/AboutPage')).default }),
      },
      {
        path: 'partnerships',
        lazy: async () => ({ Component: (await import('./pages/PartnershipsPage')).default }),
      },
      {
        path: 'contact',
        lazy: async () => {
          const mod = await import('./pages/ContactPage');
          return { Component: mod.default, action: mod.contactAction };
        },
      },
      {
        path: '*',
        lazy: async () => ({ Component: (await import('./pages/NotFoundPage')).default }),
      },
    ],
  },
];

export const router = createBrowserRouter(routes);
