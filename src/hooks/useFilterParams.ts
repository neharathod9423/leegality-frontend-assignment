import { useCallback, useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import type { FilterState } from '../types/product'
import { DEFAULT_FILTERS } from '../types/product'
import { filtersToSearchParams, searchParamsToFilters } from '../utils/filters'

export function useFilterParams() {
  const [searchParams, setSearchParams] = useSearchParams()

  const filters = useMemo(
    () => searchParamsToFilters(searchParams),
    [searchParams],
  )

  const updateFilters = useCallback(
    (updates: Partial<FilterState>, resetPage = false) => {
      const nextFilters: FilterState = {
        ...filters,
        ...updates,
        page: resetPage ? 1 : (updates.page ?? filters.page),
      }
      setSearchParams(filtersToSearchParams(nextFilters), { replace: true })
    },
    [filters, setSearchParams],
  )

  const resetFilters = useCallback(() => {
    setSearchParams(filtersToSearchParams(DEFAULT_FILTERS), { replace: true })
  }, [setSearchParams])

  const listingPath = useMemo(() => {
    const params = filtersToSearchParams(filters)
    const query = params.toString()
    return query ? `/?${query}` : '/'
  }, [filters])

  return { filters, updateFilters, resetFilters, listingPath }
}
