import { Template } from "sanity";

export const postWithCategoryTemplate: Template = {
  id: "post-with-category",
  title: "Post with Category",
  schemaType: "post",
  parameters: [
    {
      name: "categoryId",
      type: "string",
    },
    {
      name: "market",
      type: "string",
    },
  ],
  value: (params: { categoryId?: string; market?: string }) => ({
    categories: params.categoryId
      ? [
          {
            _type: "reference",
            _ref: params.categoryId,
          },
        ]
      : undefined,
    market: params.market || undefined,
  }),
};

export const postWithMarketTemplate: Template = {
  id: "post-with-market",
  title: "Post with Market",
  schemaType: "post",
  parameters: [
    {
      name: "market",
      type: "string",
    },
  ],
  value: (params: { market?: string }) => ({
    market: params.market || undefined,
  }),
};

export const authorWithMarketTemplate: Template = {
  id: "author-with-market",
  title: "Author with Market",
  schemaType: "author",
  parameters: [
    {
      name: "market",
      type: "string",
    },
  ],
  value: (params: { market?: string }) => ({
    market: params.market || undefined,
  }),
};

export const categoryWithMarketTemplate: Template = {
  id: "category-with-market",
  title: "Category with Market",
  schemaType: "category",
  parameters: [
    {
      name: "market",
      type: "string",
    },
  ],
  value: (params: { market?: string }) => ({
    market: params.market || undefined,
  }),
};
