import { defineArrayMember, defineField, defineType } from "sanity";

export const postType = defineType({
  name: "post",
  title: "Post",
  type: "document",
  groups: [
    {
      name: "content",
      title: "Content",
      default: true,
    },
    {
      name: "meta",
      title: "Meta",
    },
  ],
  fields: [
    defineField({
      name: "title",
      type: "string",
      group: "content",
      validation: (rule) => [
        rule.required().error("Title is required for publishing"),
        rule
          .max(100)
          .warning(
            "Consider keeping titles under 100 characters for better SEO"
          ),
      ],
    }),
    defineField({
      name: "slug",
      type: "slug",
      group: "content",
      description: "Used for URL paths and must be unique",
      options: {
        source: "title",
        maxLength: 96,
      },
      validation: (rule) =>
        rule.required().error("Slug is required for publishing"),
    }),
    defineField({
      name: "authors",
      type: "array",
      group: "content",
      of: [defineArrayMember({ type: "reference", to: { type: "author" } })],
      validation: (rule) =>
        rule.required().min(1).error("At least one author is required"),
    }),
    defineField({
      name: "mainImage",
      type: "image",
      group: "content",
      description: "Featured image for the post",
      options: { hotspot: true },
      fields: [
        {
          name: "alt",
          type: "string",
          title: "Alternative Text",
          description: "Important for SEO and accessibility",
          validation: (rule) =>
            rule.required().error("Alt text is required for images"),
        },
      ],
    }),
    defineField({
      name: "market",
      type: "string",
      group: "meta",
      description: "Target market for this content",
      hidden: true,
      validation: (rule) =>
        rule.required().error("Market is required for publishing"),
    }),
    defineField({
      name: "categories",
      type: "array",
      group: "meta",
      of: [defineArrayMember({ type: "reference", to: { type: "category" } })],
      validation: (rule) =>
        rule.min(1).warning("Consider adding at least one category"),
    }),
    defineField({
      name: "publishedAt",
      type: "datetime",
      group: "meta",
      initialValue: () => new Date().toISOString(),
    }),
   
    defineField({
      name: "excerpt",
      type: "text",
      group: "content",
      description: "Brief summary of the post content",
      validation: (rule) =>
        rule
          .max(200)
          .warning("Keep excerpts under 200 characters for better readability"),
    }),
    defineField({
      name: "body",
      type: "blockContent",
      group: "content",
      validation: (rule) =>
        rule.required().error("Post body is required for publishing"),
    }),
  ],
});
