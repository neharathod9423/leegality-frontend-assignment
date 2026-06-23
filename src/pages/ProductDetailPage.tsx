import { useCallback, useEffect, useState } from 'react'
import { useLocation, useNavigate, useParams } from 'react-router-dom'
import { fetchProductById } from '../api/products'
import { ErrorMessage } from '../components/ErrorMessage'
import { Header } from '../components/Header'
import { LoadingSpinner } from '../components/LoadingSpinner'
import { Pagination } from '../components/Pagination'
import { StarRating } from '../components/StarRating'
import type { Product } from '../types/product'
import { formatCategoryLabel } from '../utils/filters'

interface LocationState {
  from?: string
}

export function ProductDetailPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const location = useLocation()
  const locationState = location.state as LocationState | null

  const [product, setProduct] = useState<Product | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [imageIndex, setImageIndex] = useState(0)

  const loadProduct = useCallback(async () => {
    if (!id) {
      setError('Invalid product ID')
      setLoading(false)
      return
    }

    setLoading(true)
    setError(null)

    try {
      const data = await fetchProductById(Number(id))
      setProduct(data)
      setImageIndex(0)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load product')
    } finally {
      setLoading(false)
    }
  }, [id])

  useEffect(() => {
    loadProduct()
  }, [loadProduct])

  const handleBack = () => {
    if (locationState?.from) {
      navigate(locationState.from)
      return
    }
    navigate(-1)
  }

  const images = product?.images?.length ? product.images : product ? [product.thumbnail] : []
  const totalImages = images.length
  const totalImagePages = Math.max(1, totalImages)

  return (
    <div className="app">
      <Header />
      <div className="detail-page">
        {loading && <LoadingSpinner message="Loading product details..." />}
        {!loading && error && <ErrorMessage message={error} onRetry={loadProduct} />}

        {!loading && !error && product && (
          <div className="detail-content">
            <div className="detail-left">
              <button type="button" className="btn btn--back" onClick={handleBack}>
                ← Back
              </button>

              <div className="detail-image-wrapper">
                <img
                  src={images[imageIndex]}
                  alt={product.title}
                  className="detail-image"
                />
              </div>

              {totalImages > 1 && (
                <Pagination
                  currentPage={imageIndex + 1}
                  totalPages={totalImagePages}
                  onPageChange={(page) => setImageIndex(page - 1)}
                />
              )}
            </div>

            <div className="detail-right">
              <h1 className="detail-title">{product.title}</h1>

              <div className="detail-meta-row">
                <span className="detail-price">${product.price}</span>
                <StarRating rating={product.rating} size="md" />
              </div>

              <div className="detail-info">
                <p>
                  <strong>Brand:</strong> {product.brand}
                </p>
                <p>
                  <strong>Category:</strong> {formatCategoryLabel(product.category)}
                </p>
              </div>

              <hr className="detail-divider" />

              <section className="detail-section">
                <h2>Description</h2>
                <p>{product.description}</p>
              </section>

              {product.reviews.length > 0 && (
                <section className="detail-section">
                  <h2>Reviews</h2>
                  <div className="reviews-list">
                    {product.reviews.map((review, index) => (
                      <article key={index} className="review-card">
                        <div className="review-card__header">
                          <strong>{review.reviewerName}</strong>
                          <StarRating rating={review.rating} />
                        </div>
                        <p>{review.comment}</p>
                      </article>
                    ))}
                  </div>
                </section>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
