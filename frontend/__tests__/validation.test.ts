import { validateProduct, validatePriceRange, sanitizeInput } from '@/lib/validation'
import { ProductFormData } from '@/types/product'

describe('Validation Functions', () => {
  describe('validateProduct', () => {
    const validProduct: ProductFormData = {
      name: 'Test Product',
      category: 'Test Category',
      price: 99.99,
      description: 'This is a test product description with enough characters',
      image: 'https://example.com/image.jpg'
    }

    it('should validate a correct product', () => {
      const result = validateProduct(validProduct)
      expect(result.isValid).toBe(true)
      expect(result.errors).toHaveLength(0)
    })

    it('should reject empty name', () => {
      const product = { ...validProduct, name: '' }
      const result = validateProduct(product)
      expect(result.isValid).toBe(false)
      expect(result.errors).toContainEqual({
        field: 'name',
        message: 'Nome é obrigatório'
      })
    })

    it('should reject invalid price', () => {
      const product = { ...validProduct, price: -10 }
      const result = validateProduct(product)
      expect(result.isValid).toBe(false)
      expect(result.errors).toContainEqual({
        field: 'price',
        message: 'Preço deve ser maior que zero'
      })
    })

    it('should reject invalid URL', () => {
      const product = { ...validProduct, image: 'not-a-url' }
      const result = validateProduct(product)
      expect(result.isValid).toBe(false)
      expect(result.errors).toContainEqual({
        field: 'image',
        message: 'URL da imagem deve ser válida'
      })
    })
  })

  describe('validatePriceRange', () => {
    it('should validate correct price range', () => {
      const result = validatePriceRange(10, 100)
      expect(result.isValid).toBe(true)
      expect(result.errors).toHaveLength(0)
    })

    it('should reject negative prices', () => {
      const result = validatePriceRange(-10, 100)
      expect(result.isValid).toBe(false)
      expect(result.errors).toContainEqual({
        field: 'minPrice',
        message: 'Preço mínimo não pode ser negativo'
      })
    })

    it('should reject min > max', () => {
      const result = validatePriceRange(100, 50)
      expect(result.isValid).toBe(false)
      expect(result.errors).toContainEqual({
        field: 'priceRange',
        message: 'Preço mínimo não pode ser maior que o máximo'
      })
    })
  })

  describe('sanitizeInput', () => {
    it('should remove dangerous characters', () => {
      const input = '<script>alert("xss")</script>Test'
      const result = sanitizeInput(input)
      expect(result).toBe('scriptalert("xss")/scriptTest')
    })

    it('should trim whitespace', () => {
      const input = '  Test Product  '
      const result = sanitizeInput(input)
      expect(result).toBe('Test Product')
    })
  })
})