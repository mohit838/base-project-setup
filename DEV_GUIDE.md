# Developer Guide

This guide provides detailed instructions on how to develop and manage the Inventory Backend API.

## 🌍 Environment Management

The project supports multiple environment files based on the `APP_PROFILE` variable.

### Profile Logic

1.  **Base**: `.env` is always loaded first.
2.  **Overrides**: Based on `APP_PROFILE` (defaulting to `local`), the system loads an additional file:
    - `APP_PROFILE=local`: Loads `.env.local`
    - `APP_PROFILE=production`: Loads `.env.prod`
    - `APP_PROFILE=test`: Loads `.env.test` (Internal)

### Recommended Setup

- Keep shared configuration (like `APP_NAME`, `PORT`) in `.env`.
- Keep local secrets and DB URLs in `.env.local`.
- Keep production-specific settings in `.env.prod`.

> [!IMPORTANT]  
> Never commit `.env.local` or `.env` to version control if they contain real secrets. Use `.env.example` as a template.

## 🛠️ Commands for Environments

### Local Development

```bash
# Uses APP_PROFILE=local by default
pnpm dev
```

### Production

```bash
# Set profile explicitly if needed, or via .env
export APP_PROFILE=production
pnpm start
```

## 🧪 Testing

The testing environment automatically sets `APP_PROFILE=test` and `NODE_ENV=test` via `src/tests/setup.ts`.

```bash
pnpm test
```
