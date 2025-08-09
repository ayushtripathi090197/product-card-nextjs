import ProductCard from "@/components/ProductCard";
import products from "@/data/products";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-100 p-8">
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            image={product.image}
            title={product.title}
            description={product.description}
          />
        ))}
      </div>
    </main>
  );
}
