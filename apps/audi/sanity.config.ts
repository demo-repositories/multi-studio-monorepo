import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { visionTool } from "@sanity/vision";

import {
  schemaTypes,
  createStructure,
  postWithCategoryTemplate,
  postWithMarketTemplate,
  authorWithMarketTemplate,
  categoryWithMarketTemplate,
} from "@repo/sanity-config";

export default defineConfig({
  name: "audi-studio",
  title: "Audi Studio",

  projectId: process.env.SANITY_STUDIO_PROJECT_ID!,
  dataset: process.env.SANITY_STUDIO_DATASET || "production",
  apiVersion: process.env.SANITY_STUDIO_API_VERSION || "2024-01-01",

  plugins: [
    structureTool({
      structure: (S) => createStructure(S, "audi"),
    }),
    visionTool(),
  ],

  schema: {
    types: schemaTypes,
    templates: [
      postWithCategoryTemplate,
      postWithMarketTemplate,
      authorWithMarketTemplate,
      categoryWithMarketTemplate,
    ],
  },
});
