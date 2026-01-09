import React from 'react'
import { render } from '@testing-library/react'
import ProductManager from '@/app/page'

// Mock Zustand store
jest.mock('@/store/productStore', () => ({
  useProductStore: () => ({
    filteredProducts: [
      {
        id: '1',
        name: 'Test Product',
        category: 'Test Category',
        price: 99.99,
        description: 'Test description',
        image: 'https://example.com/image.jpg'
      }
    ],
    filters: {
      name: '',
      minPrice: 0,
      maxPrice: Infinity,
      category: ''
    },
    sortBy: 'name',
    sortDirection: 'asc',
    currentPage: 1,
    itemsPerPage: 12,
    isLoading: false,
    addProduct: jest.fn(),
    updateProduct: jest.fn(),
    deleteProduct: jest.fn(),
    setFilters: jest.fn(),
    setSorting: jest.fn(),
    clearFilters: jest.fn(),
    setCurrentPage: jest.fn(),
    setItemsPerPage: jest.fn(),
    initializeProducts: jest.fn(),
  })
}))

describe('ProductManager', () => {
  it('renders correctly', () => {
    const { container } = render(<ProductManager />)
    expect(container.firstChild).toMatchSnapshot()
  })

  it('displays the main heading', () => {
    const { getByText } = render(<ProductManager />)
    expect(getByText('Gerenciador de Produtos')).toBeInTheDocument()
  })

  it('displays the new product button', () => {
    const { getByText } = render(<ProductManager />)
    expect(getByText('Novo Produto')).toBeInTheDocument()
  })
})