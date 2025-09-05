# Sanity Studio Environment Setup

This guide explains how to configure the Sanity Studio apps in this monorepo.

## Overview

This monorepo contains two Sanity Studio applications:

- **Ford Studio** (port 3333) - `/apps/ford/`
- **Audi Studio** (port 3334) - `/apps/audi/`

Both studios share the same schema types from the `@repo/sanity-config` package.

## Environment Configuration

Each studio requires environment variables to connect to your Sanity project:

### Required Environment Variables

| Variable                    | Description            | Example      |
| --------------------------- | ---------------------- | ------------ |
| `SANITY_STUDIO_PROJECT_ID`  | Your Sanity project ID | `abc123def`  |
| `SANITY_STUDIO_DATASET`     | Dataset name           | `production` |
| `SANITY_STUDIO_API_VERSION` | API version (optional) | `2024-01-01` |

### Setup Steps

1. **Create Sanity Projects**
   - Go to [sanity.io/manage](https://sanity.io/manage)
   - Create separate projects for Ford and Audi (or use the same project with different datasets)

2. **Configure Ford Studio**

   ```bash
   cd apps/ford
   cp .env.example .env.local
   # Edit .env.local with your Ford project details
   ```

3. **Configure Audi Studio**

   ```bash
   cd apps/audi
   cp .env.example .env.local
   # Edit .env.local with your Audi project details
   ```

4. **Start Development**

   ```bash
   # From monorepo root
   pnpm install

   # Start Ford Studio
   pnpm --filter ford dev

   # Start Audi Studio (in another terminal)
   pnpm --filter audi dev
   ```

## Project Structure

```
multi-studio-monorepo/
├── apps/
│   ├── ford/                 # Ford Sanity Studio
│   │   ├── .env.example     # Environment template
│   │   ├── .env.local       # Your local config (git ignored)
│   │   └── sanity.config.ts # Studio configuration
│   └── audi/                # Audi Sanity Studio
│       ├── .env.example     # Environment template
│       ├── .env.local       # Your local config (git ignored)
│       └── sanity.config.ts # Studio configuration
└── packages/
    └── sanity-config/       # Shared schema types
        └── src/schemaTypes/ # Post, Author, Category, etc.
```

## Schema Types

Both studios use the same shared schema types:

- **Posts** - Blog posts with rich content
- **Authors** - Author profiles with bio and images
- **Categories** - Content organization
- **Block Content** - Reusable rich text components

## Deployment

When deploying to production:

1. Set environment variables in your hosting platform
2. Use different project IDs for staging/production environments
3. Consider using different datasets for each environment

## Troubleshooting

**Missing Project ID Error:**

- Ensure `.env.local` exists and contains `SANITY_STUDIO_PROJECT_ID`
- Check that the project ID is correct in [sanity.io/manage](https://sanity.io/manage)

**Build Errors:**

- Run `pnpm check-types` to verify TypeScript compilation
- Ensure all required environment variables are set
