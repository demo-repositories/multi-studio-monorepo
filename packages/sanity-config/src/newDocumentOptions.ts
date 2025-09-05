import { TemplateItem } from "sanity";

export const createPostWithMarketTemplate = (market: string) => ({
  // id: `${market}-post`,
  templateId: "post-with-market",
  parameters: {
    market,
  },
});

export const createAuthorWithMarketTemplate = (market: string) => ({
  id: `${market}-author`,
  templateId: "author-with-market",
  parameters: {
    market,
  },
});

export const createCategoryWithMarketTemplate = (market: string) => ({
  id: `${market}-category`,
  templateId: "category-with-market",
  title: "Category with Market",
  parameters: {
    market,
  },
});
