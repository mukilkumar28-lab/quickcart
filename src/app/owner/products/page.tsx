import Badge from "@/components/Badge";
import { sampleInventory } from "@/lib/sample-owner";

export default function OwnerProductsPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold text-green-700">Products and Stock</h1>
      <p className="mt-1 text-gray-600">
        {sampleInventory.length} products. Editing comes in Phase 5.
      </p>

      <div className="mt-6 overflow-x-auto rounded-xl border border-gray-200 bg-white">
        <table className="w-full text-left text-sm">
          <thead className="bg-gray-50 text-gray-600">
            <tr>
              <th className="px-4 py-3 font-medium">Product</th>
              <th className="px-4 py-3 font-medium">Category</th>
              <th className="px-4 py-3 font-medium">Price</th>
              <th className="px-4 py-3 font-medium">Stock</th>
              <th className="px-4 py-3 font-medium">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {sampleInventory.map((item) => (
              <tr key={item.id}>
                <td className="px-4 py-3 font-medium">{item.name}</td>
                <td className="px-4 py-3">{item.category}</td>
                <td className="px-4 py-3">₹{item.price}</td>
                <td className="px-4 py-3">{item.stock}</td>
                <td className="px-4 py-3">
                  {item.stock === 0 ? (
                    <Badge color="red">Out of stock</Badge>
                  ) : item.stock <= item.reorderLevel ? (
                    <Badge color="yellow">Low stock</Badge>
                  ) : (
                    <Badge color="green">In stock</Badge>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
