import React, { useState, useEffect } from 'react';
import { ProductFilters as FilterType } from '@/types/product';
import { useDebounce } from '@/hooks';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { getUniqueCategories } from '@/utils/helpers';
import { useProducts } from '@/store/productStore';

interface ProductFiltersProps {
  filters: FilterType;
  onFiltersChange: (filters: Partial<FilterType>) => void;
  onClearFilters: () => void;
}

const ProductFilters: React.FC<ProductFiltersProps> = ({
  filters,
  onFiltersChange,
  onClearFilters,
}) => {
  const products = useProducts();
  const [localFilters, setLocalFilters] = useState(filters);
  
  const debouncedName = useDebounce(localFilters.name, 300);
  const debouncedMinPrice = useDebounce(localFilters.minPrice, 500);
  const debouncedMaxPrice = useDebounce(localFilters.maxPrice, 500);
  const debouncedCategory = useDebounce(localFilters.category, 300);

  // Update parent when debounced values change
  useEffect(() => {
    onFiltersChange({
      name: debouncedName,
      minPrice: debouncedMinPrice,
      maxPrice: debouncedMaxPrice === Infinity ? Infinity : debouncedMaxPrice,
      category: debouncedCategory,
    });
  }, [debouncedName, debouncedMinPrice, debouncedMaxPrice, debouncedCategory, onFiltersChange]);

  // Sync local state with prop changes
  useEffect(() => {
    setLocalFilters(filters);
  }, [filters]);

  const handleInputChange = (field: keyof FilterType) => (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const value = field === 'minPrice' || field === 'maxPrice' 
      ? parseFloat(e.target.value) || 0 
      : e.target.value;
    
    setLocalFilters(prev => ({
      ...prev,
      [field]: value,
    }));
  };

  const categories = getUniqueCategories(products);
  const hasActiveFilters = 
    filters.name || 
    filters.minPrice > 0 || 
    filters.maxPrice < Infinity || 
    filters.category;

  return (
    <div className="bg-white p-6 rounded-xl border border-blue-100 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-blue-700 rounded-lg flex items-center justify-center">
            <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
            </svg>
          </div>
          <h2 className="text-lg font-bold text-gray-900">Filtros</h2>
        </div>
        {hasActiveFilters && (
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={onClearFilters}
            className="text-blue-600 hover:text-blue-700 hover:bg-blue-50"
          >
            <svg
              className="w-4 h-4 mr-1"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
            Limpar
          </Button>
        )}
      </div>

      <div className="space-y-5">
        {/* Search by name */}
        <Input
          label="Buscar por nome"
          value={localFilters.name}
          onChange={handleInputChange('name')}
          placeholder="Digite o nome..."
        />

        {/* Price range */}
        <div>
          <label className="text-sm font-semibold text-gray-700 mb-3 block">Faixa de Preço</label>
          <div className="grid grid-cols-2 gap-3">
            <Input
              type="number"
              step="0.01"
              min="0"
              value={localFilters.minPrice || ''}
              onChange={handleInputChange('minPrice')}
              placeholder="Mín"
            />
            
            <Input
              type="number"
              step="0.01"
              min="0"
              value={localFilters.maxPrice === Infinity ? '' : localFilters.maxPrice || ''}
              onChange={handleInputChange('maxPrice')}
              placeholder="Máx"
            />
          </div>
        </div>

        {/* Category filter */}
        <div>
          <label className="text-sm font-semibold text-gray-700 mb-3 block">Categoria</label>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setLocalFilters(prev => ({ ...prev, category: '' }))}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                !localFilters.category
                  ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-md shadow-blue-500/30'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Todas
            </button>
            
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setLocalFilters(prev => ({ 
                  ...prev, 
                  category: prev.category === category ? '' : category 
                }))}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  localFilters.category === category
                    ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-md shadow-blue-500/30'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export { ProductFilters };