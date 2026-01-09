import { ProductFormData } from '@/types/product';

export interface ValidationError {
  field: string;
  message: string;
}

export interface ValidationResult {
  isValid: boolean;
  errors: ValidationError[];
}

export const validateProduct = (data: ProductFormData): ValidationResult => {
  const errors: ValidationError[] = [];

  // Name validation
  if (!data.name || data.name.trim().length === 0) {
    errors.push({ field: 'name', message: 'Nome é obrigatório' });
  } else if (data.name.trim().length < 2) {
    errors.push({ field: 'name', message: 'Nome deve ter pelo menos 2 caracteres' });
  } else if (data.name.trim().length > 100) {
    errors.push({ field: 'name', message: 'Nome deve ter no máximo 100 caracteres' });
  }

  // Category validation
  if (!data.category || data.category.trim().length === 0) {
    errors.push({ field: 'category', message: 'Categoria é obrigatória' });
  } else if (data.category.trim().length < 2) {
    errors.push({ field: 'category', message: 'Categoria deve ter pelo menos 2 caracteres' });
  }

  // Price validation
  if (data.price === undefined || data.price === null) {
    errors.push({ field: 'price', message: 'Preço é obrigatório' });
  } else if (data.price <= 0) {
    errors.push({ field: 'price', message: 'Preço deve ser maior que zero' });
  } else if (data.price > 999999.99) {
    errors.push({ field: 'price', message: 'Preço deve ser menor que R$ 999.999,99' });
  }

  // Description validation
  if (!data.description || data.description.trim().length === 0) {
    errors.push({ field: 'description', message: 'Descrição é obrigatória' });
  } else if (data.description.trim().length < 10) {
    errors.push({ field: 'description', message: 'Descrição deve ter pelo menos 10 caracteres' });
  } else if (data.description.trim().length > 500) {
    errors.push({ field: 'description', message: 'Descrição deve ter no máximo 500 caracteres' });
  }

  // Image URL validation
  if (!data.image || data.image.trim().length === 0) {
    errors.push({ field: 'image', message: 'URL da imagem é obrigatória' });
  } else {
    try {
      new URL(data.image);
    } catch {
      errors.push({ field: 'image', message: 'URL da imagem deve ser válida' });
    }
  }

  return {
    isValid: errors.length === 0,
    errors
  };
};

export const validatePriceRange = (minPrice: number, maxPrice: number): ValidationResult => {
  const errors: ValidationError[] = [];

  if (minPrice < 0) {
    errors.push({ field: 'minPrice', message: 'Preço mínimo não pode ser negativo' });
  }

  if (maxPrice < 0) {
    errors.push({ field: 'maxPrice', message: 'Preço máximo não pode ser negativo' });
  }

  if (minPrice > maxPrice) {
    errors.push({ field: 'priceRange', message: 'Preço mínimo não pode ser maior que o máximo' });
  }

  return {
    isValid: errors.length === 0,
    errors
  };
};

export const sanitizeInput = (input: string): string => {
  return input.trim().replace(/[<>]/g, '');
};

export const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const validateRequired = (value: any, fieldName: string): ValidationError | null => {
  if (value === undefined || value === null || value === '') {
    return { field: fieldName, message: `${fieldName} é obrigatório` };
  }
  return null;
};