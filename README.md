# React + Redux (RTK Query) — FakeStore Demo 🚀

A small demo application that showcases using **React**, **Redux Toolkit** (including RTK Query), **React Router**, and **Tailwind CSS** to build a product browsing UI backed by the public Fake Store API.

---

## ✨ Highlights

- Protected routes with a simple auth simulation (login persists in Redux state).
- Product list with search and category filtering.
- Product detail view with edit & delete actions (optimistic UI updates).
- RTK Query for caching, automatic refetching, and efficient networking.
- Tailwind CSS for responsive UI and Lucide icons for lightweight visuals.

---

## 🧰 Tech Stack

- React + Vite
- Redux Toolkit (RTK Query)
- React Router DOM
- Tailwind CSS
- Lucide React (icons)
- ESLint

---

## 🚀 Getting started

Prerequisites: Node.js 18+ and npm.

1. Clone the repo and install dependencies:

```bash
npm install
```

2. Start the dev server:

```bash
npm run dev
```

3. Open the app in the browser at:

```
http://localhost:5173
```

### Useful npm scripts

- `npm run dev` — start development server
- `npm run build` — build production assets
- `npm run preview` — preview production build locally
- `npm run lint` — run ESLint

---

## 🔐 Authentication behavior

- Login is a simple simulation: any username/password will succeed and set `state.auth.isLoggedIn` to `true`.
- Protected routes use `src/components/RequireAuth.jsx` which redirects unauthenticated users to `/login` and stores the attempted route in `location.state.from` so users can be redirected back after signing in.

Example login redirect (in `Login.jsx`):

```js
// after successful login
const from = location.state?.from?.pathname || '/';
navigate(from, { replace: true });
```

---

## 🔁 API & Optimistic Updates

- The app fetches product data from the public Fake Store API (https://fakestoreapi.com) via RTK Query (`src/features/products/productsApi.js`).
- Note: the Fake Store API accepts PUT/DELETE but doesn't persist changes. This project uses optimistic updates so edits/deletes update the UI immediately for a better UX, but the server state won't actually change.

---

## 📁 Project structure (important files)

- `src/app/store.js` — Redux store setup
- `src/features/auth/authSlice.js` — authentication slice
- `src/features/products/productsApi.js` — RTK Query endpoints
- `src/components/RequireAuth.jsx` — route protection wrapper
- `src/pages/Login.jsx` — login page
- `src/pages/ProductList.jsx` — product listing
- `src/pages/ProductDetail.jsx` — product detail & edit/delete actions

---

## 🤝 Contributing

- Feel free to open issues or submit PRs to add features, tests, or improvements.
- Keep changes small and focused; add tests where applicable.

---

## 📄 License

This project is provided as-is for demo/learning purposes. Use or adapt it freely.

---

If you'd like, I can also add a short development checklist, example environment variables, or a CONTRIBUTING.md file. 
