import type { FilterState, Product } from '../types/product'
import { ITEMS_PER_PAGE } from '../types/product'

export function formatCategoryLabel(category: string): string {
  if (typeof category !== 'string') {
    return String(category)
  }

  return category
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ')
}

export function extractUniqueBrands(products: Product[]): string[] {
  const brands = new Set<string>()
  products.forEach((product) => {
    if (product.brand) {
      brands.add(product.brand)
    }
  })
  return Array.from(brands).sort()
}

export function filterProducts(products: Product[], filters: FilterState): Product[] {
  return products.filter((product) => {
    if (filters.categories.length > 0 && !filters.categories.includes(product.category)) {
      return false
    }

    if (filters.brands.length > 0 && !filters.brands.includes(product.brand)) {
      return false
    }

    if (filters.minPrice !== '') {
      const min = parseFloat(filters.minPrice)
      if (!Number.isNaN(min) && product.price < min) {
        return false
      }
    }

    if (filters.maxPrice !== '') {
      const max = parseFloat(filters.maxPrice)
      if (!Number.isNaN(max) && product.price > max) {
        return false
      }
    }

    if (filters.search.trim()) {
      const query = filters.search.toLowerCase()
      const matchesTitle = product.title.toLowerCase().includes(query)
      const matchesBrand = product.brand?.toLowerCase().includes(query)
      const matchesCategory = product.category.toLowerCase().includes(query)
      if (!matchesTitle && !matchesBrand && !matchesCategory) {
        return false
      }
    }

    return true
  })
}

export function paginateProducts(products: Product[], page: number): Product[] {
  const start = (page - 1) * ITEMS_PER_PAGE
  return products.slice(start, start + ITEMS_PER_PAGE)
}

export function getTotalPages(totalItems: number): number {
  return Math.max(1, Math.ceil(totalItems / ITEMS_PER_PAGE))
}

export function filtersToSearchParams(filters: FilterState): URLSearchParams {
  const params = new URLSearchParams()

  if (filters.categories.length > 0) {
    params.set('categories', filters.categories.join(','))
  }
  if (filters.brands.length > 0) {
    params.set('brands', filters.brands.join(','))
  }
  if (filters.minPrice) {
    params.set('minPrice', filters.minPrice)
  }
  if (filters.maxPrice) {
    params.set('maxPrice', filters.maxPrice)
  }
  if (filters.search) {
    params.set('search', filters.search)
  }
  if (filters.page > 1) {
    params.set('page', String(filters.page))
  }

  return params
}

export function searchParamsToFilters(searchParams: URLSearchParams): FilterState {
  const categories = searchParams.get('categories')?.split(',').filter(Boolean) ?? []
  const brands = searchParams.get('brands')?.split(',').filter(Boolean) ?? []
  const minPrice = searchParams.get('minPrice') ?? ''
  const maxPrice = searchParams.get('maxPrice') ?? ''
  const search = searchParams.get('search') ?? ''
  const page = parseInt(searchParams.get('page') ?? '1', 10)

  return {
    categories,
    brands,
    minPrice,
    maxPrice,
    search,
    page: Number.isNaN(page) || page < 1 ? 1 : page,
  }
}
