export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  description: string;
  image: string;
}

export interface ProductFormData {
  name: string;
  category: string;
  price: number;
  description: string;
  image: string;
}

export interface ProductFilters {
  name: string;
  minPrice: number;
  maxPrice: number;
  category: string;
}

export type SortOption = 'name' | 'price' | 'category';
export type SortDirection = 'asc' | 'desc';