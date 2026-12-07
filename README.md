# FLOWZEN

**Work Smarter. Flow Better.**

FLOWZEN is a workspace-based Project Management & Team Collaboration platform built with **Laravel + Inertia.js + React + TypeScript + Tailwind CSS v4 + MySQL**.

## Architecture

- **Backend:** Laravel 12 (Eloquent ORM, Policies, Form Requests, Actions, Services, Reverb)
- **Frontend:** React 19 + TypeScript + Inertia.js + Tailwind CSS v4 + shadcn/ui + Lucide Icons
- **Database:** MySQL (migrations & seeders in `database/`)
- **Localization:** Bahasa Indonesia (default) & English (`lang/` and `resources/js/locales/`)

## Local Setup

```bash
cp .env.example .env
composer install
php artisan key:generate
php artisan migrate --seed
php artisan storage:link
npm install
npm run dev
```

## Testing & Verification

```bash
npm run lint
npm run build
php artisan test
```
