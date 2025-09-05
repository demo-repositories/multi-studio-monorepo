import { defineField, defineType } from "sanity";

export const authorType = defineType({
  name: "author",
  title: "Author",
  type: "document",
  fields: [
    defineField({
      name: "name",
      type: "string",
      validation: (rule) =>
        rule.required().error("Author name is required for publishing"),
    }),
    defineField({
      name: "slug",
      type: "slug",
      description: "Used for URL paths and must be unique",
      options: {
        source: "name",
        maxLength: 96,
      },
      validation: (rule) =>
        rule.required().error("Slug is required for publishing"),
    }),
    defineField({
      name: "market",
      type: "string",
      description: "Primary market for this author",
      hidden: true,
      validation: (rule) =>
        rule.required().error("Market is required for publishing"),
    }),
    defineField({
      name: "image",
      type: "image",
      description: "Author profile photo",
      options: { hotspot: true },
    }),
    defineField({
      name: "bio",
      type: "array",
      of: [
        {
          title: "Block",
          type: "block",
          styles: [{ title: "Normal", value: "normal" }],
          lists: [],
        },
      ],
      description: "Brief biography of the author",
    }),
  ],
  preview: {
    select: {
      title: "name",
      media: "image",
      market: "market",
    },
    prepare(selection) {
      const { market } = selection;
      const marketLabels = {
        "north-america": "NA",
        europe: "EU",
        "asia-pacific": "APAC",
        "latin-america": "LATAM",
        mea: "MEA",
        global: "Global",
      };
      const marketLabel = market
        ? marketLabels[market as keyof typeof marketLabels] || market
        : "";
      return {
        ...selection,
        subtitle: marketLabel ? `Market: ${marketLabel}` : "",
      };
    },
  },
});
