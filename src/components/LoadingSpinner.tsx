interface LoadingSpinnerProps {
  message?: string
}

export function LoadingSpinner({ message = 'Loading products...' }: LoadingSpinnerProps) {
  return (
    <div className="loading-spinner" role="status">
      <div className="loading-spinner__circle" />
      <p>{message}</p>
    </div>
  )
}
