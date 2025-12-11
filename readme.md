# Woodoo Blog

A minimal TypeScript + React blog starter using Vite, Apollo Client (GraphQL), and React Router.

---

## Tech stack

- React 19 (with TypeScript)
- Vite (dev server & build)
- Apollo Client 4 + GraphQL
- React Router v7
- ESLint + TypeScript for linting and types

---

## Project structure

```
src/
├─ apollo/
│  ├─ client.tsx           # Apollo Client setup
│  └─ useApolloQuery.tsx   # Custom hook wrapping Apollo queries
├─ assets/
│  └─ react.svg            # Static assets
├─ components/
│  └─ BlogPost.tsx         # Single blog post component
├─ Pages/
│  └─ BlogList.tsx         # Blog list page
├─ routes/
│  └─ route.tsx            # Route definitions
├─ App.css
├─ App.tsx
├─ index.css
├─ main.tsx                # App bootstrap
└─ .gitignore
```

> The structure above is taken from the provided screenshot. Keep components small and page-level files inside `Pages/`.

---

## Getting started

### Prerequisites

- Node.js (18+ recommended)
- npm or pnpm or yarn

### Install

```bash
# with npm
npm install

# with pnpm
pnpm install

# with yarn
yarn install
```

### Environment

Create a `.env` file at project root (if needed) to configure GraphQL endpoint and any other secrets. Example:

```
VITE_GRAPHQL_URL=https://your-graphql-endpoint.com/graphql
```

Vite exposes `VITE_` prefixed variables to client code.

---

## Available scripts

The `package.json` contains these scripts:

- `npm run dev` — start the Vite dev server
- `npm run build` — run TypeScript build (`tsc -b`) and then `vite build`
- `npm run preview` — locally preview production build (`vite preview`)
- `npm run lint` — run ESLint across the project

Run them with `npm run <script>` (or `pnpm/yarn <script>`).

---

## Key files overview

- `src/apollo/client.tsx` — configure and export the Apollo Client instance. Use `VITE_GRAPHQL_URL` as the server URI.
- `src/apollo/useApolloQuery.tsx` — a thin custom hook around `useQuery` to centralize fetch policy, error handling, and typing.
- `src/components/BlogPost.tsx` — presentational component to render a single post.
- `src/Pages/BlogList.tsx` — page that fetches and lists posts (uses the hook above).
- `src/routes/route.tsx` — central route configuration wired into `react-router-dom`.
- `src/main.tsx` — mounts the app, wraps with ApolloProvider and Router when applicable.

---

## Recommended conventions

- Keep GraphQL queries colocated with the components/pages that use them.
- Use typed GraphQL codegen if the project grows (not included by default).
- Small components in `components/`, pages in `Pages/`, and cross-cutting logic in `apollo/`.

---

## Linting & Type checking

- ESLint is configured as a dev dependency. Run `npm run lint` before commits.
- TypeScript is used — `npm run build` runs the type-check via `tsc -b`.

---

## Deployment

1. `npm run build`
2. Serve the `dist/` output on any static hosting (Netlify, Vercel, Firebase Hosting, etc.).

---

## Contributing

1. Fork the repo
2. Create a branch for your feature/fix
3. Add meaningful commits
4. Run lint and tests (if added)
5. Open a PR describing the change

---

## License

This project is unlicensed — add a `LICENSE` file or change this to the license you prefer.

---

If you'd like, I can also:
- add example `client.tsx` and `useApolloQuery.tsx` templates,
- include a sample `.eslintrc` and `tsconfig.json`,
- or make the README shorter/more detailed.

