import type { Product } from "../types/Product";
import ProductCard from "./ProductCard";

interface Props {
  products: Product[];
  loading: boolean;
}
const ProductList = ({ products, loading }: Props) => {
  if (loading) return <div className="text-center py-8">Loading…</div>;
  if (!products.length)
    return <div className="text-center py-8">No results found.</div>;
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
      {products.map((p) => (
        <ProductCard key={p.id} product={p} />
      ))}
    </div>
  );
};

export default ProductList;
