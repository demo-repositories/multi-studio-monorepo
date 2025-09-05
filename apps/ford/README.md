# Ford Sanity Studio

This is a Sanity Studio workspace for the Ford project.

## Getting Started

1. Install dependencies:

   ```bash
   pnpm install
   ```

2. Set up environment variables:

   ```bash
   cp .env.example .env.local
   ```

   Update the `.env.local` file with your Sanity project details:

   ```bash
   SANITY_STUDIO_PROJECT_ID=your-ford-project-id
   SANITY_STUDIO_DATASET=production
   ```

3. Start the development server:

   ```bash
   pnpm dev
   ```

4. Open [http://localhost:3333](http://localhost:3333) in your browser to access the Studio.

## Project Setup

Before you can use this Studio, you'll need to:

1. Create a new Sanity project at [sanity.io](https://sanity.io)
2. Copy the environment file and add your project details:
   ```bash
   cp .env.example .env.local
   ```
3. Update `.env.local` with your actual project ID and dataset name
4. Your project ID can be found at [sanity.io/manage](https://sanity.io/manage)

## Quick Start

From the monorepo root:

```bash
# Install all dependencies
pnpm install

# Start the Ford Studio in development mode
pnpm --filter ford dev
```

Or from the ford app directory:

```bash
cd apps/ford
pnpm dev
```

## Schema Types

This Studio includes the following schema types:

- **Post**: Blog posts or articles with rich text content
- **Author**: Author profiles with bio and image
- **Category**: Content categories for organizing posts
- **Block Content**: Reusable rich text content blocks

## Commands

- `pnpm dev` - Start development server on port 3333
- `pnpm build` - Build the Studio for production
- `pnpm deploy` - Deploy the Studio to Sanity's hosting
- `pnpm lint` - Run ESLint
- `pnpm check-types` - Run TypeScript type checking
