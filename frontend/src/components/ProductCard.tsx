import React from 'react';
import Image from 'next/image';
import { Product } from '@/types/product';
import { formatCurrency } from '@/utils/helpers';
import { Card, CardContent, CardFooter } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';

interface ProductCardProps {
  product: Product;
  onEdit?: (product: Product) => void;
  onDelete?: (id: string) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ 
  product, 
  onEdit, 
  onDelete 
}) => {
  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement>) => {
    e.currentTarget.src = 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400&h=300&fit=crop';
  };

  return (
    <Card className="overflow-hidden h-full flex flex-col hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-blue-100">
      <div className="relative h-48 overflow-hidden bg-gradient-to-br from-blue-50 to-blue-100">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover"
          onError={handleImageError}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
        />
        <div className="absolute top-3 right-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white px-3 py-1.5 rounded-full text-xs font-semibold shadow-lg">
          {product.category}
        </div>
      </div>
      
      <CardContent className="p-5 flex-1">
        <h3 className="font-bold text-lg line-clamp-1 text-gray-900 mb-2">
          {product.name}
        </h3>
        
        <p className="text-sm text-gray-600 line-clamp-2 mb-4">
          {product.description}
        </p>
        
        <div className="mt-auto">
          <div className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
            {formatCurrency(product.price)}
          </div>
        </div>
      </CardContent>
      
      {(onEdit || onDelete) && (
        <CardFooter className="p-4 pt-0 flex gap-3 border-t border-blue-50">
          {onEdit && (
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => onEdit(product)}
              className="flex-1 border-blue-200 text-blue-700 hover:bg-blue-50 hover:border-blue-300"
            >
              <svg
                className="w-4 h-4 mr-1.5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                />
              </svg>
              Editar
            </Button>
          )}
          
          {onDelete && (
            <Button
              type="button"
              variant="destructive"
              size="sm"
              onClick={() => onDelete(product.id)}
              className="flex-1"
            >
              <svg
                className="w-4 h-4 mr-1.5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                />
              </svg>
              Excluir
            </Button>
          )}
        </CardFooter>
      )}
    </Card>
  );
};

export { ProductCard };