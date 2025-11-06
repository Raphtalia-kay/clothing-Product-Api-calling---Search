import type { Product } from "../types/Product";
// import clsx from "clsx";

interface Props {
  product: Product;
}

const ProductCard = ({ product }: Props) => {
  return (
    <section className="bg-white rounded-2xl shadow-sm overflow-hidden">
      <div className="h-48 flex items-center justify-center bg-gray-100">
        {product.thumbnail ? (
          <img src={product.thumbnail} alt={product.title} className="max-h-44 object-contain" />
        ) : (
          <div className="text-sm text-gray-500">No Image</div>
        )}
      </div>

      <div className="p-4">
        <h3 className="text-sm font-medium line-clamp-2">{product.title}</h3>
        <p className="text-xs text-gray-500 mt-1 line-clamp-2">{product.brand}</p>

        <div className="mt-3 flex items-center justify-between">
          <div>
            <div className="text-lg font-semibold">${product.price}</div>
            {product.discountPercentage ? (
              <div className="text-xs text-green-600">-{product.discountPercentage}%</div>
            ) : null}
          </div>

          <div className="text-xs text-gray-500">{product.rating ?? "—"} ★</div>
        </div>
      </div>
    </section>
  )
}

export default ProductCard