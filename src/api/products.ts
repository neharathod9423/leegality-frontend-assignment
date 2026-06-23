import type { Category, Product, ProductsResponse } from '../types/product'

const BASE_URL = 'https://dummyjson.com'

async function handleResponse<T>(response: Response): Promise<T> {
  if (!response.ok) {
    throw new Error(`API error: ${response.status} ${response.statusText}`)
  }
  return response.json()
}

export async function fetchProducts(limit = 100, skip = 0): Promise<ProductsResponse> {
  const response = await fetch(`${BASE_URL}/products?limit=${limit}&skip=${skip}`)
  return handleResponse<ProductsResponse>(response)
}

export async function fetchCategories(): Promise<Category[]> {
  const response = await fetch(`${BASE_URL}/products/categories`)
  return handleResponse<Category[]>(response)
}

export async function fetchProductsByCategory(
  category: string,
  limit = 100,
  skip = 0,
): Promise<ProductsResponse> {
  const response = await fetch(
    `${BASE_URL}/products/category/${encodeURIComponent(category)}?limit=${limit}&skip=${skip}`,
  )
  return handleResponse<ProductsResponse>(response)
}

export async function fetchProductById(id: number): Promise<Product> {
  const response = await fetch(`${BASE_URL}/products/${id}`)
  return handleResponse<Product>(response)
}
