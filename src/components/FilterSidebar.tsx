import { useEffect, useState } from 'react'
import type { Category, FilterState } from '../types/product'

interface FilterSidebarProps {
  categories: Category[]
  brands: string[]
  filters: FilterState
  onFilterChange: (updates: Partial<FilterState>, resetPage?: boolean) => void
}

export function FilterSidebar({
  categories,
  brands,
  filters,
  onFilterChange,
}: FilterSidebarProps) {
  const [sidebarSearch, setSidebarSearch] = useState('')
  const [minPrice, setMinPrice] = useState(filters.minPrice)
  const [maxPrice, setMaxPrice] = useState(filters.maxPrice)

  useEffect(() => {
    setMinPrice(filters.minPrice)
    setMaxPrice(filters.maxPrice)
  }, [filters.minPrice, filters.maxPrice])

  const toggleCategory = (slug: string) => {
    const next = filters.categories.includes(slug)
      ? filters.categories.filter((item) => item !== slug)
      : [...filters.categories, slug]
    onFilterChange({ categories: next }, true)
  }

  const toggleBrand = (brand: string) => {
    const next = filters.brands.includes(brand)
      ? filters.brands.filter((item) => item !== brand)
      : [...filters.brands, brand]
    onFilterChange({ brands: next }, true)
  }

  const applyPriceRange = () => {
    onFilterChange({ minPrice, maxPrice }, true)
  }

  const filteredCategories = categories.filter((category) =>
    category.name.toLowerCase().includes(sidebarSearch.toLowerCase()),
  )

  return (
    <aside className="filter-sidebar">
      <div className="filter-sidebar__search">
        <span className="filter-sidebar__search-icon" aria-hidden="true">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
        </span>
        <input
          type="text"
          placeholder="Search..."
          value={sidebarSearch}
          onChange={(event) => setSidebarSearch(event.target.value)}
          className="filter-sidebar__search-input"
        />
      </div>

      <section className="filter-section">
        <h3 className="filter-section__title">Categories</h3>
        <ul className="filter-list">
          {filteredCategories.map((category) => (
            <li key={category.slug} className="filter-list__item">
              <label className="filter-checkbox">
                <input
                  type="checkbox"
                  checked={filters.categories.includes(category.slug)}
                  onChange={() => toggleCategory(category.slug)}
                />
                <span>{category.name}</span>
              </label>
            </li>
          ))}
        </ul>
      </section>

      <section className="filter-section">
        <h3 className="filter-section__title">Price Range</h3>
        <div className="price-range">
          <input
            type="number"
            placeholder="Min"
            value={minPrice}
            min="0"
            onChange={(event) => setMinPrice(event.target.value)}
            className="price-range__input"
          />
          <input
            type="number"
            placeholder="Max"
            value={maxPrice}
            min="0"
            onChange={(event) => setMaxPrice(event.target.value)}
            className="price-range__input"
          />
        </div>
        <button type="button" className="btn btn--primary btn--full" onClick={applyPriceRange}>
          Apply
        </button>
      </section>

      <section className="filter-section">
        <h3 className="filter-section__title">Brands</h3>
        <ul className="filter-list">
          {brands.map((brand) => (
            <li key={brand} className="filter-list__item">
              <label className="filter-checkbox">
                <input
                  type="checkbox"
                  checked={filters.brands.includes(brand)}
                  onChange={() => toggleBrand(brand)}
                />
                <span>{brand}</span>
              </label>
            </li>
          ))}
        </ul>
      </section>
    </aside>
  )
}
