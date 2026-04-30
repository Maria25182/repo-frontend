# repo-auth-ui

Frontend React para autenticación y gestión de usuarios.

## Stack
- React 18 + Vite
- React Router DOM v6
- React Hook Form
- Zustand (estado global)
- Axios

## Épicas Jira relacionadas
| Epic | Stories |
|------|---------|
| EPIC-1: Autenticación | Login, Registro, Logout, Rutas privadas |
| EPIC-2: Gestión de usuarios | Listado de usuarios |
| EPIC-3: Testing frontend | Tests de LoginForm |

## Instalación
```bash
cp .env.example .env
npm install
npm run dev
```

## Estructura
```
src/
├── components/auth/   # LoginForm, RegisterForm, PrivateRoute
├── hooks/             # useAuth
├── pages/             # LoginPage, RegisterPage, DashboardPage
├── services/          # api.js
├── store/             # authStore (Zustand)
└── test/              # Vitest + Testing Library
```
