export interface SearchableItem {
  id: string;
  name?: string;
  title?: string;
  code?: string;
  description?: string;
  [key: string]: any;
}

export const filterItems = <T extends SearchableItem>(
  items: T[],
  query: string,
  searchFields: string[] = ['name', 'title', 'code', 'description'],
): T[] => {
  if (!query.trim()) {
    return items;
  }

  const lowercaseQuery = query.toLowerCase().trim();

  return items.filter(item => {
    return searchFields.some(field => {
      const fieldValue = item[field];
      if (typeof fieldValue === 'string') {
        return fieldValue.toLowerCase().includes(lowercaseQuery);
      }
      return false;
    });
  });
};

export const searchProducts = (products: any[], query: string) => {
  return filterItems(products, query, ['name', 'productId']);
};

export const searchCoupons = (coupons: any[], query: string) => {
  return filterItems(coupons, query, ['code', 'description', 'condition']);
};

export default {
  filterItems,
  searchProducts,
  searchCoupons,
};
