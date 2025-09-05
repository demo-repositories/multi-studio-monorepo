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
  createPostWithMarketTemplate,
  createAuthorWithMarketTemplate,
  createCategoryWithMarketTemplate,
} from "@repo/sanity-config";

export default defineConfig({
  name: "ford-studio",
  title: "Ford Studio",

  projectId: process.env.SANITY_STUDIO_PROJECT_ID!,
  dataset: process.env.SANITY_STUDIO_DATASET || "production",
  apiVersion: process.env.SANITY_STUDIO_API_VERSION || "2024-01-01",

  plugins: [
    structureTool({
      structure: (S) => createStructure(S, "ford"),
    }),
    visionTool(),
  ],
  document: {
    newDocumentOptions: () => [
      createPostWithMarketTemplate("ford"),
  //     createAuthorWithMarketTemplate("ford"),
  //     createCategoryWithMarketTemplate("ford"),
    ],
  },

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
