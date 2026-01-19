import { ProductCard } from "../Components/index.jsx";
import { items } from "../assets/products.js";

export function ProductPage() {
  console.log(items); // Check if it's an array
  console.log(items[0]); // Check the keys: "EAN Number"

  return (
    <main className="max-w-7xl mx-auto px-4 pb-12 pt-32">
      <div className="grid gap-y-8 gap-x-6 grid-cols-[repeat(auto-fit,minmax(250px,1fr))]">
        {items.map((product) => (
          <ProductCard product={product} key={product["EAN Number"]} />
        ))}
      </div>
    </main>
  );
}
