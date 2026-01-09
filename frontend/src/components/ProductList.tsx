import React from 'react';
import { Product, SortOption, SortDirection } from '@/types/product';
import { ProductCard } from '@/components/ProductCard';
import { Button } from '@/components/ui/Button';
import { Select } from '@/components/ui/Select';
import { usePagination } from '@/hooks';

interface ProductListProps {
  products: Product[];
  sortBy: SortOption;
  sortDirection: SortDirection;
  currentPage: number;
  itemsPerPage: number;
  totalItems: number;
  onSort: (sortBy: SortOption, direction?: SortDirection) => void;
  onPageChange: (page: number) => void;
  onItemsPerPageChange: (items: number) => void;
  onEdit?: (product: Product) => void;
  onDelete?: (id: string) => void;
  isLoading?: boolean;
}

const ProductList: React.FC<ProductListProps> = ({
  products,
  sortBy,
  sortDirection,
  currentPage,
  itemsPerPage,
  totalItems,
  onSort,
  onPageChange,
  onItemsPerPageChange,
  onEdit,
  onDelete,
  isLoading = false,
}) => {
  const pagination = usePagination(totalItems, itemsPerPage, currentPage);
  
  const sortOptions = [
    { value: 'name', label: 'Nome' },
    { value: 'price', label: 'Preço' },
    { value: 'category', label: 'Categoria' },
  ];

  const itemsPerPageOptions = [
    { value: '6', label: '6 por página' },
    { value: '12', label: '12 por página' },
    { value: '24', label: '24 por página' },
    { value: '48', label: '48 por página' },
  ];

  const handleSortChange = (value: string) => {
    onSort(value as SortOption);
  };

  const toggleSortDirection = () => {
    onSort(sortBy, sortDirection === 'asc' ? 'desc' : 'asc');
  };

  const paginatedProducts = products.slice(
    pagination.startIndex,
    pagination.endIndex
  );

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="flex justify-center items-center py-12">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
          <span className="ml-2 text-gray-600">Carregando produtos...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header with sorting and pagination controls */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-4 rounded-lg border border-gray-200">
        <div className="flex items-center gap-4">
          <span className="text-sm text-gray-600">
            {totalItems > 0 
              ? `${pagination.currentItems.start}-${pagination.currentItems.end} de ${pagination.currentItems.total} produtos`
              : 'Nenhum produto encontrado'
            }
          </span>
        </div>

        <div className="flex items-center gap-4">
          {/* Items per page */}
          <Select
            options={itemsPerPageOptions}
            value={itemsPerPage.toString()}
            onChange={(e) => onItemsPerPageChange(parseInt(e.target.value))}
            className="w-40"
          />

          {/* Sort controls */}
          <div className="flex items-center gap-2">
            <Select
              options={sortOptions}
              value={sortBy}
              onChange={(e) => handleSortChange(e.target.value)}
              className="w-32"
            />
            
            <Button
              variant="outline"
              size="sm"
              onClick={toggleSortDirection}
              className="px-2"
              title={`Ordenar ${sortDirection === 'asc' ? 'decrescente' : 'crescente'}`}
            >
              <svg
                className={`w-4 h-4 transition-transform ${
                  sortDirection === 'desc' ? 'rotate-180' : ''
                }`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M7 11l5-5m0 0l5 5m-5-5v12"
                />
              </svg>
            </Button>
          </div>
        </div>
      </div>

      {/* Products Grid */}
      {totalItems === 0 ? (
        <div className="text-center py-12">
          <svg
            className="mx-auto h-12 w-12 text-gray-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2M4 13h2m13-8V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v1M7 8h10"
            />
          </svg>
          <h3 className="mt-2 text-sm font-medium text-gray-900">Nenhum produto encontrado</h3>
          <p className="mt-1 text-sm text-gray-500">
            Tente ajustar os filtros ou adicionar novos produtos.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {paginatedProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))}
        </div>
      )}

      {/* Pagination */}
      {pagination.totalPages > 1 && (
        <div className="flex items-center justify-center space-x-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => onPageChange(currentPage - 1)}
            disabled={!pagination.hasPrevPage}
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
                d="M15 19l-7-7 7-7"
              />
            </svg>
            Anterior
          </Button>

          <div className="flex space-x-1">
            {pagination.pageNumbers.map((pageNum, index) => (
              <React.Fragment key={index}>
                {pageNum === '...' ? (
                  <span className="px-3 py-2 text-gray-500">...</span>
                ) : (
                  <Button
                    variant={pageNum === currentPage ? 'primary' : 'outline'}
                    size="sm"
                    onClick={() => onPageChange(pageNum as number)}
                    className="w-10"
                  >
                    {pageNum}
                  </Button>
                )}
              </React.Fragment>
            ))}
          </div>

          <Button
            variant="outline"
            size="sm"
            onClick={() => onPageChange(currentPage + 1)}
            disabled={!pagination.hasNextPage}
          >
            Próxima
            <svg
              className="w-4 h-4 ml-1"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </Button>
        </div>
      )}
    </div>
  );
};

export { ProductList };