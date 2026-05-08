# Clerk React + Convex

Playground kecil untuk memastikan sesi Clerk bisa dipakai oleh backend Convex.

## Setup

1. Copy `.env.example` menjadi `.env.local`.
2. Isi `VITE_CLERK_PUBLISHABLE_KEY` dari Clerk Dashboard > API keys.
3. Di root project, isi `CLERK_JWT_ISSUER_DOMAIN` dengan Clerk Frontend API URL, contoh:

```env
CLERK_JWT_ISSUER_DOMAIN=https://your-clerk-app.clerk.accounts.dev
```

4. Jalankan Convex dari root project:

```bash
npx convex dev
```

5. Jalankan app ini:

```bash
npm run dev
```

Jika email user Clerk sama dengan email seed Convex, query `api.auth.currentClerkUser` akan menampilkan role dan profil akademik yang cocok.
