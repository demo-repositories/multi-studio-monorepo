import { blockContentType } from "./schemaTypes/blockContentType";
import { categoryType } from "./schemaTypes/categoryType";
import { postType } from "./schemaTypes/postType";
import { authorType } from "./schemaTypes/authorType";

export const schemaTypes = [
  blockContentType,
  categoryType,
  postType,
  authorType,
];

// Export structure and templates
export { createStructure } from "./structure";
export {
  postWithCategoryTemplate,
  postWithMarketTemplate,
  authorWithMarketTemplate,
  categoryWithMarketTemplate,
} from "./templates";
export {
  createPostWithMarketTemplate,
  createAuthorWithMarketTemplate,
  createCategoryWithMarketTemplate,
} from "./newDocumentOptions";
