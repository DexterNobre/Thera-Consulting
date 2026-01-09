import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';
import { immer } from 'zustand/middleware/immer';
import { Product, ProductFilters, SortOption, SortDirection } from '@/types/product';
import { mockProducts } from '@/mocks/products';

interface ProductState {
  products: Product[];
  filteredProducts: Product[];
  filters: ProductFilters;
  sortBy: SortOption;
  sortDirection: SortDirection;
  currentPage: number;
  itemsPerPage: number;
  isLoading: boolean;
  error: string | null;
}

interface ProductActions {
  // Product CRUD
  addProduct: (product: Omit<Product, 'id'>) => void;
  updateProduct: (id: string, product: Partial<Product>) => void;
  deleteProduct: (id: string) => void;
  
  // Filtering and sorting
  setFilters: (filters: Partial<ProductFilters>) => void;
  setSorting: (sortBy: SortOption, direction?: SortDirection) => void;
  clearFilters: () => void;
  
  // Pagination
  setCurrentPage: (page: number) => void;
  setItemsPerPage: (items: number) => void;
  
  // Utility
  applyFiltersAndSort: () => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  initializeProducts: () => void;
}

type ProductStore = ProductState & ProductActions;

const initialFilters: ProductFilters = {
  name: '',
  minPrice: 0,
  maxPrice: Infinity,
  category: '',
};

export const useProductStore = create<ProductStore>()(
  devtools(
    persist(
      (set, get) => ({
        // Initial state
        products: [],
        filteredProducts: [],
        filters: initialFilters,
        sortBy: 'name',
        sortDirection: 'asc',
        currentPage: 1,
        itemsPerPage: 12,
        isLoading: false,
        error: null,

        // Actions
        addProduct: (productData) => {
          const newProduct: Product = {
            ...productData,
            id: crypto.randomUUID(),
          };
          set((state) => ({
            products: [...state.products, newProduct]
          }));
          get().applyFiltersAndSort();
        },

        updateProduct: (id, updates) => {
          set((state) => ({
            products: state.products.map(p => 
              p.id === id ? { ...p, ...updates } : p
            )
          }));
          get().applyFiltersAndSort();
        },

        deleteProduct: (id) => {
          set((state) => ({
            products: state.products.filter(p => p.id !== id)
          }));
          get().applyFiltersAndSort();
        },

        setFilters: (newFilters) => {
          set((state) => ({
            filters: { ...state.filters, ...newFilters },
            currentPage: 1
          }));
          get().applyFiltersAndSort();
        },

        setSorting: (sortBy, direction) => {
          set((state) => ({
            sortBy,
            sortDirection: direction || (state.sortDirection === 'asc' ? 'desc' : 'asc')
          }));
          get().applyFiltersAndSort();
        },

        clearFilters: () => {
          set({
            filters: { ...initialFilters },
            currentPage: 1
          });
          get().applyFiltersAndSort();
        },

        setCurrentPage: (page) => {
          set({ currentPage: page });
        },

        setItemsPerPage: (items) => {
          set({ itemsPerPage: items, currentPage: 1 });
        },

        applyFiltersAndSort: () => {
          const state = get();
          const { products, filters, sortBy, sortDirection } = state;
          
          // Apply filters
          let filtered = products.filter((product) => {
            const matchesName = !filters.name || 
              product.name.toLowerCase().includes(filters.name.toLowerCase());
            const matchesPrice = product.price >= filters.minPrice && 
              product.price <= (filters.maxPrice === Infinity ? Number.MAX_VALUE : filters.maxPrice);
            const matchesCategory = !filters.category || 
              product.category.toLowerCase().includes(filters.category.toLowerCase());
            
            return matchesName && matchesPrice && matchesCategory;
          });

          // Apply sorting
          filtered.sort((a, b) => {
            let comparison = 0;
            
            switch (sortBy) {
              case 'name':
                comparison = a.name.localeCompare(b.name);
                break;
              case 'price':
                comparison = a.price - b.price;
                break;
              case 'category':
                comparison = a.category.localeCompare(b.category);
                break;
            }
            
            return sortDirection === 'desc' ? -comparison : comparison;
          });

          set({ filteredProducts: filtered });
        },

        setLoading: (loading) => {
          set({ isLoading: loading });
        },

        setError: (error) => {
          set({ error });
        },

        initializeProducts: () => {
          set({ products: mockProducts });
          get().applyFiltersAndSort();
        },
      }),
      {
        name: 'product-store',
        partialize: (state) => ({
          products: state.products,
          filters: state.filters,
          sortBy: state.sortBy,
          sortDirection: state.sortDirection,
          itemsPerPage: state.itemsPerPage,
        }),
      }
    ),
    { name: 'ProductStore' }
  )
);

// Selectors for optimized re-renders
export const useProducts = () => useProductStore((state) => state.products);
export const useFilteredProducts = () => useProductStore((state) => state.filteredProducts);
export const useProductFilters = () => useProductStore((state) => state.filters);
export const useProductSorting = () => useProductStore((state) => ({ 
  sortBy: state.sortBy, 
  sortDirection: state.sortDirection 
}));
export const useProductPagination = () => useProductStore((state) => ({
  currentPage: state.currentPage,
  itemsPerPage: state.itemsPerPage,
  totalItems: state.filteredProducts.length,
}));