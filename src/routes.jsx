import App from './App.jsx'
import Home from './pages/Home.jsx'
import { services } from './data/services.js'
import { industries } from './data/industries.js'
import { insights } from './data/insights.js'

// Route table. Pages for services, industries and insights are templates: every
// entry in their data file is pre-rendered automatically via getStaticPaths.
export const routes = [
  {
    path: '/',
    Component: App,
    entry: 'src/App.jsx',
    children: [
      { index: true, Component: Home },
      { path: 'about', lazy: () => import('./pages/About.jsx') },
      { path: 'services', lazy: () => import('./pages/ServicesIndex.jsx') },
      {
        path: 'services/:slug',
        lazy: () => import('./pages/ServicePage.jsx'),
        getStaticPaths: () => services.map((s) => `services/${s.slug}`),
      },
      { path: 'industries', lazy: () => import('./pages/IndustriesIndex.jsx') },
      {
        path: 'industries/:slug',
        lazy: () => import('./pages/IndustryPage.jsx'),
        getStaticPaths: () => industries.map((i) => `industries/${i.slug}`),
      },
      { path: 'consulting', lazy: () => import('./pages/Consulting.jsx') },
      { path: 'solutions', lazy: () => import('./pages/Solutions.jsx') },
      { path: 'insights', lazy: () => import('./pages/Insights.jsx') },
      {
        path: 'insights/:slug',
        lazy: () => import('./pages/InsightPage.jsx'),
        getStaticPaths: () => insights.map((p) => `insights/${p.slug}`),
      },
      { path: 'contact', lazy: () => import('./pages/Contact.jsx') },
      { path: 'privacy', lazy: () => import('./pages/Legal.jsx') },
      { path: 'terms', lazy: () => import('./pages/Legal.jsx') },
      // Pre-rendered so Netlify can serve it as the site-wide 404 page.
      { path: '404', lazy: () => import('./pages/NotFound.jsx') },
      { path: '*', lazy: () => import('./pages/NotFound.jsx') },
    ],
  },
]
