import { defineField, defineType } from "sanity";

export const categoryType = defineType({
  name: "category",
  title: "Category",
  type: "document",
  fields: [
    defineField({
      name: "title",
      type: "string",
      validation: (rule) =>
        rule.required().error("Title is required for publishing"),
    }),
    defineField({
      name: "slug",
      type: "slug",
      description: "Used for URL paths and must be unique",
      options: {
        source: "title",
        maxLength: 96,
      },
      validation: (rule) =>
        rule.required().error("Slug is required for publishing"),
    }),
    defineField({
      name: "market",
      type: "string",
      description: "Target market for this category",
      hidden: true,
      validation: (rule) =>
        rule.required().error("Market is required for publishing"),
    }),
    defineField({
      name: "description",
      type: "text",
      description: "Brief description of the category",
      validation: (rule) =>
        rule.warning(
          "Consider adding a description to help users understand this category"
        ),
    }),
  ],
  preview: {
    select: {
      title: "title",
      subtitle: "description",
    },
  },
});
