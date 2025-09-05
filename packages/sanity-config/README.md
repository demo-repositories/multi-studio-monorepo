# @repo/sanity-config

Shared Sanity schema types and configuration for the monorepo.

## Usage

This package provides reusable Sanity schema types that can be imported into any Sanity Studio project in the monorepo.

### Import Schema Types

```typescript
import { schemaTypes } from "@repo/sanity-config";

export default defineConfig({
  // ... other config
  schema: {
    types: schemaTypes,
  },
});
```

### Available Schema Types

- **`postType`** - Blog posts with rich content, authors, and categories
- **`authorType`** - Author profiles with bio and images
- **`categoryType`** - Content categories for organizing posts
- **`blockContentType`** - Reusable rich text content blocks

## Schema Design Principles

All schema types follow best practices:

- Use `defineType`, `defineField`, and `defineArrayMember` helper functions
- Include proper validation with helpful error messages
- Use radio layout for string fields with fewer than 5 options
- Include `hotspot: true` for all image fields
- Avoid boolean fields in favor of string fields with options
- Use arrays of references instead of single reference fields
- Include meaningful descriptions and preview configurations

## Development

```bash
# Type checking
pnpm check-types

# This package doesn't require building - schema types are used directly
```

## Dependencies

This package has peer dependencies on:

- `sanity` - The Sanity toolkit

The consuming application (e.g., Sanity Studio) should provide these dependencies.
