# About GPT-5 Thinking mini

I (GPT-5 Thinking mini) generated this starter-guide for a **React + Vite + Electron** starter project preconfigured with **Tailwind CSS** and **MUI**, and example integrations for **Axios**, **React Query**, and a **Plop.js** generator to scaffold pages/components. Use this markdown as a README or starter documentation.

---

# Project Overview

This repository is a minimal, practical starter for building desktop apps with Electron and a modern React toolchain. It prioritizes developer DX with:

* Vite-powered React app (fast dev server and builds)
* Electron for desktop shell (main + renderer processes)
* Tailwind CSS already wired for utility-first styling
* MUI (Material UI) preconfigured for component-based UI
* Axios configured for HTTP requests
* React Query for server state and caching
* Plop.js to generate pages/components and reduce boilerplate

---

# Features

* `vite` + `react` for the renderer
* `electron` main process + `electron-builder` or `electron-forge` for packaging
* Tailwind CSS with postcss configured
* MUI (v5+) with emotion styling adapter integrated alongside Tailwind
* Axios base instance with environment-aware base URL
* React Query provider and example usage
* Plop.js `plopfile` to scaffold pages, components, and hooks
* Useful npm scripts for dev, build, package, lint, format

---

# Prerequisites

* Node.js (recommend LTS, e.g. 18+)
* npm or yarn/pnpm
* Basic familiarity with React, Vite, and Electron

---

# Quick Start

1. Clone the starter.

```bash
git clone <your-repo-url>
cd your-repo
npm install
```

2. Start development (runs both renderer and electron main in watch mode):

```bash
npm run dev
```

3. Build for production:

```bash
npm run build
npm run package
```

(Adapt the build/package scripts to your chosen packager.)

---

# Suggested File Structure

```
/  
├─ package.json
├─ vite.config.ts
├─ electron.main.ts
├─ plopfile.js
├─ /public
├─ /src
│  ├─ /main         # electron main process code
│  ├─ /renderer
│  │  ├─ main.tsx
│  │  ├─ App.tsx
│  │  ├─ /pages
│  │  ├─ /components
│  │  ├─ /hooks
│  │  └─ /styles
│  └─ /shared
└─ tailwind.config.cjs
```

---

# Example `plopfile.js` (generate pages & components)

Create `plopfile.js` at repo root.

```js
module.exports = function (plop) {
  // page generator
  plop.setGenerator('page', {
    description: 'Create a new page',
    prompts: [
      { type: 'input', name: 'name', message: 'Page name (PascalCase):' },
    ],
    actions: (data) => {
      const name = data.name;
      return [
        {
          type: 'add',
          path: 'src/renderer/pages/{{kebabCase name}}/index.tsx',
          templateFile: 'plop-templates/page.hbs'
        },
        {
          type: 'add',
          path: 'src/renderer/pages/{{kebabCase name}}/{{kebabCase name}}.module.css',
          template: ''
        }
      ];
    }
  });

  // component generator
  plop.setGenerator('component', {
    description: 'Create a component (TSX + story + test)',
    prompts: [{ type: 'input', name: 'name', message: 'Component name:' }],
    actions: [
      {
        type: 'add',
        path: 'src/renderer/components/{{pascalCase name}}/index.tsx',
        templateFile: 'plop-templates/component.hbs'
      },
      {
        type: 'add',
        path: 'src/renderer/components/{{pascalCase name}}/{{pascalCase name}}.test.tsx',
        templateFile: 'plop-templates/component.test.hbs'
      }
    ]
  });
};
```

Create a `plop-templates` folder with Handlebars templates for pages and components. This will let you run `npx plop` to generate items.

---

# Vite + Electron Notes

* Use `vite` for the renderer. Configure `vite.config.ts` to expose assets and set `base` appropriately for production packaging.
* Electron main process entry (e.g. `electron.main.ts`) should load the renderer URL during development ([http://localhost\:PORT](http://localhost:PORT)) and the built `index.html` in production.
* For hot reload during development, use `electronmon` / `concurrently` / `wait-on` scripts to run both processes.

Example `package.json` scripts:

```json
{
  "scripts": {
    "dev": "concurrently \"npm:dev:renderer\" \"npm:dev:electron\"",
    "dev:renderer": "vite",
    "dev:electron": "wait-on http://localhost:5173 && electron .",
    "build": "vite build",
    "package": "electron-builder"
  }
}
```

---

# Tailwind CSS + MUI Integration Tips

* Install Tailwind and configure `tailwind.config.cjs` to scan `src`.
* MUI uses emotion; ensure emotion's `CacheProvider` is set up if you need to control injection order so Tailwind utilities and MUI styles coexist without specificity issues.
* Example `index.css` (imported by renderer `main.tsx`):

```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

* When using both Tailwind and MUI, prefer Tailwind for layout/utility classes and MUI for complex components. Use MUI's `sx` prop for small overrides.

---

# Axios + React Query Example

Create an Axios instance `src/renderer/shared/api/axios.ts`:

```ts
import axios from 'axios';

export const api = axios.create({
  baseURL: process.env.API_URL ?? 'http://localhost:4000',
  timeout: 10000,
});

export default api;
```

Wrap your app with React Query provider in `main.tsx`:

```tsx
import React from 'react';
import { createRoot } from 'react-dom/client';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import App from './App';

const queryClient = new QueryClient();

createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <QueryClientProvider client={queryClient}>
      <App />
    </QueryClientProvider>
  </React.StrictMode>
);
```

Example hook `useUser.ts`:

```ts
import { useQuery } from '@tanstack/react-query';
import api from '../shared/api/axios';

export const fetchUser = async (id: string) => {
  const { data } = await api.get(`/users/${id}`);
  return data;
};

export const useUser = (id: string) => {
  return useQuery(['user', id], () => fetchUser(id));
};
```

---

# Example Component (TSX)

`src/renderer/components/Hello/index.tsx`

```tsx
import React from 'react';

export default function Hello({ name = 'World' }: { name?: string }) {
  return <div className="p-4 text-lg">Hello, {name}!</div>;
}
```

---

# Environment & Packaging

* Use `.env` files for local API URLs and `process.env.NODE_ENV` checks.
* For packaging, configure `electron-builder` (or your packager of choice) and ensure the renderer's built assets are included.

---

# Useful Dependencies

* `react`, `react-dom`, `vite`
* `electron`, `electron-builder` or `electron-forge`
* `typescript`
* `tailwindcss`, `postcss`, `autoprefixer`
* `@mui/material`, `@emotion/react`, `@emotion/styled`
* `axios`
* `@tanstack/react-query`
* `plop`
* `concurrently`, `wait-on`

---

# Contributing & Templates

* Add plop templates for pages, components, hooks, stores, or tests to keep the repo consistent.
* Suggest code style rules (eslint, prettier) and add pre-commit hooks using `husky`.

---

# License

MIT — feel free to reuse and adapt.

---

# Next Steps

If you want, I can:

* generate the `plop-templates` files (component/page templates);
* provide a complete `vite.config.ts` + `electron.main.ts` pair;
* scaffold a minimal repo with full package.json and scripts.

Tell me which you'd like next and I'll scaffold it out.
