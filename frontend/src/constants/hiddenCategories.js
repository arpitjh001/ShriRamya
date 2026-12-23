/**
 * Category slugs hidden from shoppers. Their pages show "Page not found" and
 * they are left out of menus and filters. The categories and any products in
 * them stay in the database, so taking a slug off this list brings it back.
 */
export const HIDDEN_CATEGORY_SLUGS = [
  'jewellery',
  'earrings',
  'bangles',
  'necklaces',
  'rings',
  'set-pieces',
];

export const isHiddenCategorySlug = (slug = '') => {
  let value = String(slug);
  try {
    value = decodeURIComponent(value);
  } catch {
    // keep the raw value
  }
  return HIDDEN_CATEGORY_SLUGS.includes(value.trim().toLowerCase());
};
