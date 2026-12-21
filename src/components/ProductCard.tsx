import Badge from "@/components/Badge";
import type { Product } from "@/lib/sample-products";

type ProductCardProps = {
  product: Product;
  onAdd: () => void;
};

export default function ProductCard({ product, onAdd }: ProductCardProps) {
  return (
    <div className="flex flex-col rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
      <Badge color="gray">{product.category}</Badge>

      <h3 className="mt-3 font-semibold">{product.name}</h3>
      <p className="text-sm text-gray-500">{product.unit}</p>

      <div className="mt-3 flex items-center justify-between">
        <p className="text-lg font-bold text-green-700">₹{product.price}</p>
        {!product.inStock && <Badge color="red">Out of stock</Badge>}
      </div>

      <button
        onClick={onAdd}
        disabled={!product.inStock}
        className="mt-4 rounded-lg bg-green-600 py-2 text-sm font-semibold text-white hover:bg-green-700 disabled:cursor-not-allowed disabled:bg-gray-300"
      >
        Add to cart
      </button>
    </div>
  );
}