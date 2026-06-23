import { Link } from 'react-router-dom'
import type { Product } from '../types/product'
import { StarRating } from './StarRating'

interface ProductCardProps {
  product: Product
  listingPath: string
}

export function ProductCard({ product, listingPath }: ProductCardProps) {
  return (
    <Link
      to={`/product/${product.id}`}
      state={{ from: listingPath }}
      className="product-card"
    >
      <div className="product-card__image-wrapper">
        <img
          src={product.thumbnail}
          alt={product.title}
          className="product-card__image"
          loading="lazy"
        />
      </div>
      <div className="product-card__content">
        <h3 className="product-card__title">{product.title}</h3>
        <p className="product-card__price">${product.price}</p>
        <StarRating rating={product.rating} />
      </div>
    </Link>
  )
}
