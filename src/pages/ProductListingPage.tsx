import { useCallback, useEffect, useMemo, useState } from 'react'
import { fetchCategories, fetchProducts } from '../api/products'
import { ErrorMessage } from '../components/ErrorMessage'
import { FilterSidebar } from '../components/FilterSidebar'
import { Header } from '../components/Header'
import { LoadingSpinner } from '../components/LoadingSpinner'
import { Pagination } from '../components/Pagination'
import { ProductCard } from '../components/ProductCard'
import { useFilterParams } from '../hooks/useFilterParams'
import type { Category, Product } from '../types/product'
import {
  extractUniqueBrands,
  filterProducts,
  getTotalPages,
  paginateProducts,
} from '../utils/filters'

export function ProductListingPage() {
  const { filters, updateFilters, listingPath } = useFilterParams()
  const [products, setProducts] = useState<Product[]>([])
  const [categories, setCategories] = useState<Category[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const loadData = useCallback(async () => {
    setLoading(true)
    setError(null)

    try {
      const [productsResponse, categoriesResponse] = await Promise.all([
        fetchProducts(100),
        fetchCategories(),
      ])
      setProducts(productsResponse.products)
      setCategories(categoriesResponse)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load products')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    loadData()
  }, [loadData])

  const brands = useMemo(() => extractUniqueBrands(products), [products])

  const filteredProducts = useMemo(
    () => filterProducts(products, filters),
    [products, filters],
  )

  const totalPages = useMemo(
    () => getTotalPages(filteredProducts.length),
    [filteredProducts.length],
  )

  const currentPage = Math.min(filters.page, totalPages)

  const paginatedProducts = useMemo(
    () => paginateProducts(filteredProducts, currentPage),
    [filteredProducts, currentPage],
  )

  useEffect(() => {
    if (filters.page > totalPages) {
      updateFilters({ page: totalPages })
    }
  }, [filters.page, totalPages, updateFilters])

  const handlePageChange = (page: number) => {
    updateFilters({ page })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="app">
      <Header />
      <div className="listing-layout">
        <FilterSidebar
          categories={categories}
          brands={brands}
          filters={filters}
          onFilterChange={updateFilters}
        />

        <main className="listing-main">
          <div className="listing-main__header">
            <span className="listing-main__header-icon" aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
            </span>
            <h1>Filters</h1>
          </div>

          {loading && <LoadingSpinner />}
          {!loading && error && <ErrorMessage message={error} onRetry={loadData} />}

          {!loading && !error && paginatedProducts.length === 0 && (
            <div className="empty-state">
              <p>No products match your filters.</p>
            </div>
          )}

          {!loading && !error && paginatedProducts.length > 0 && (
            <>
              <div className="product-grid">
                {paginatedProducts.map((product) => (
                  <ProductCard key={product.id} product={product} listingPath={listingPath} />
                ))}
              </div>

              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={handlePageChange}
              />
            </>
          )}
        </main>
      </div>
    </div>
  )
}
