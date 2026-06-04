# Cloud Module

UI prototype for the Cloud file management module — built with React, TypeScript, Vite and Tailwind CSS.

## Stack

- **React 18** + **TypeScript**
- **Vite** — dev server & bundler
- **Tailwind CSS** — utility-first styling

## Getting started

```bash
npm install
npm run dev
```

## Project structure

```
src/
├── assets/          # Static images, SVGs, fonts
├── components/
│   ├── cloud/       # Cloud feature components
│   │   └── modals/  # Modal dialogs
│   ├── layout/      # App shell (Sidebar, Toolbar)
│   └── ui/          # Reusable atomic components (Button, Checkbox, Icons…)
├── constants/       # Shared constant values and config
├── data/            # Mock data (replace with API calls in production)
├── hooks/           # Reusable custom React hooks
└── types/           # TypeScript type definitions
```

## Available scripts

| Command           | Description              |
|-------------------|--------------------------|
| `npm run dev`     | Start development server |
| `npm run build`   | Production build         |
| `npm run preview` | Preview production build |
