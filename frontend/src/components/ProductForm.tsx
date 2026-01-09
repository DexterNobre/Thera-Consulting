import React, { useState, useEffect } from 'react';
import { Product, ProductFormData } from '@/types/product';
import { validateProduct, ValidationError } from '@/lib/validation';
import { Input } from '@/components/ui/Input';
import { Textarea } from '@/components/ui/Textarea';
import { Button } from '@/components/ui/Button';

interface ProductFormProps {
  product?: Product;
  onSubmit: (data: ProductFormData) => void;
  onCancel: () => void;
  isLoading?: boolean;
}

const ProductForm: React.FC<ProductFormProps> = ({
  product,
  onSubmit,
  onCancel,
  isLoading = false,
}) => {
  const [formData, setFormData] = useState<ProductFormData>({
    name: product?.name || '',
    category: product?.category || '',
    price: product?.price || 0,
    description: product?.description || '',
    image: product?.image || '',
  });

  const [errors, setErrors] = useState<ValidationError[]>([]);
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  const getFieldError = (field: string): string | undefined => {
    return errors.find(error => error.field === field)?.message;
  };

  const handleInputChange = (field: keyof ProductFormData) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const value = field === 'price' ? parseFloat(e.target.value) || 0 : e.target.value;
    
    setFormData(prev => ({
      ...prev,
      [field]: value,
    }));

    // Clear field error when user starts typing
    if (errors.some(error => error.field === field)) {
      setErrors(prev => prev.filter(error => error.field !== field));
    }
  };

  const handleBlur = (field: string) => () => {
    setTouched(prev => ({ ...prev, [field]: true }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const validation = validateProduct(formData);
    
    if (!validation.isValid) {
      setErrors(validation.errors);
      setTouched({
        name: true,
        category: true,
        price: true,
        description: true,
        image: true,
      });
      return;
    }

    onSubmit(formData);
  };

  const isFormValid = errors.length === 0 && 
    formData.name.trim() && 
    formData.category.trim() && 
    formData.price > 0 && 
    formData.description.trim() && 
    formData.image.trim();

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
        <div className="flex items-start space-x-3">
          <div className="flex-shrink-0">
            <svg className="w-5 h-5 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
            </svg>
          </div>
          <div className="flex-1">
            <p className="text-sm text-blue-800 font-medium">
              {product ? 'Atualize as informações do produto' : 'Preencha todos os campos para cadastrar um novo produto'}
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Input
          label="Nome do Produto *"
          value={formData.name}
          onChange={handleInputChange('name')}
          onBlur={handleBlur('name')}
          error={touched.name ? getFieldError('name') : undefined}
          placeholder="Ex: Notebook Dell Inspiron"
          maxLength={100}
        />

        <Input
          label="Categoria *"
          value={formData.category}
          onChange={handleInputChange('category')}
          onBlur={handleBlur('category')}
          error={touched.category ? getFieldError('category') : undefined}
          placeholder="Ex: Eletrônicos"
          maxLength={50}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Input
          label="Preço (R$) *"
          type="number"
          step="0.01"
          min="0"
          max="999999.99"
          value={formData.price || ''}
          onChange={handleInputChange('price')}
          onBlur={handleBlur('price')}
          error={touched.price ? getFieldError('price') : undefined}
          placeholder="0,00"
        />

        <Input
          label="URL da Imagem *"
          type="url"
          value={formData.image}
          onChange={handleInputChange('image')}
          onBlur={handleBlur('image')}
          error={touched.image ? getFieldError('image') : undefined}
          placeholder="https://exemplo.com/imagem.jpg"
        />
      </div>

      <Textarea
        label="Descrição *"
        value={formData.description}
        onChange={handleInputChange('description')}
        onBlur={handleBlur('description')}
        error={touched.description ? getFieldError('description') : undefined}
        placeholder="Descreva as características principais do produto..."
        rows={4}
        maxLength={500}
      />

      {/* Image Preview */}
      {formData.image && (
        <div className="space-y-3">
          <label className="text-sm font-semibold text-gray-700">Preview da Imagem</label>
          <div className="relative w-full h-48 border-2 border-dashed border-blue-200 rounded-xl overflow-hidden bg-gradient-to-br from-blue-50 to-blue-100">
            <img
              src={formData.image}
              alt="Preview"
              className="w-full h-full object-cover"
              onError={(e) => {
                e.currentTarget.src = 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400&h=300&fit=crop';
              }}
            />
          </div>
        </div>
      )}

      <div className="flex justify-end space-x-4 pt-6 border-t border-gray-200">
        <Button
          type="button"
          variant="outline"
          onClick={onCancel}
          disabled={isLoading}
          className="min-w-[120px]"
        >
          Cancelar
        </Button>
        
        <Button
          type="submit"
          isLoading={isLoading}
          disabled={!isFormValid || isLoading}
          className="min-w-[120px] shadow-lg shadow-blue-500/30"
        >
          {product ? 'Atualizar' : 'Cadastrar'}
        </Button>
      </div>
    </form>
  );
};

export { ProductForm };