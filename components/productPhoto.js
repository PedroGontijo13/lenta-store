/* eslint-disable @next/next/no-img-element */
export default function ProductPhoto({ product, className = "", eager = false }) {
  if (!product.image) {
    return (
      <div className={`flex items-center justify-center text-sm text-muted ${className}`}>
        No photo yet
      </div>
    );
  }

  return (
    <div className={className}>
      <img
        src={product.image}
        alt={product.name}
        className="product-photo"
        loading={eager ? "eager" : "lazy"}
        decoding="async"
      />
    </div>
  );
}
