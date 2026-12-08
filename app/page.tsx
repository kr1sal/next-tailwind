import ProductCard from "./components/ProductCard";
import { products } from "./data/product";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-200 px-4 py-10">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.id} {...product} />
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <button
            type="button"
            className="w-full rounded-full bg-blue-950 px-16 py-4 text-sm font-medium uppercase tracking-wide text-white transition-colors duration-200 hover:bg-blue-800 sm:w-auto"
          >
            Смотреть всю коллекцию
          </button>
        </div>
      </div>
    </main>
  );
}
