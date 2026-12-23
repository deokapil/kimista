import Link from "next/link";
import Header from "@/components/Header";
import products from "@/data/products.json";
import Image from "next/image";

export default function ProductsPage() {
  return (
    <div className="bg-base-100 min-h-screen">
      <Header />

      {/* Hero banner */}
      <section className="bg-primary text-primary-content py-16">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 text-center">
          <div className="text-4xl font-bold mb-4 text-white">Our Products</div>
          <p className="text-primary-content/80 max-w-xl mx-auto">
            Science-backed healthcare formulations crafted for better outcomes.
          </p>
        </div>
      </section>

      <main className="max-w-7xl mx-auto px-4 lg:px-8 py-14">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map((product) => (
            <Link
              key={product.id}
              href={`/products/${product.slug}`}
              className="card bg-base-100 border border-base-300 shadow hover:shadow-lg transition-shadow group"
            >
              {/* Product image */}
              <div className="relative mx-auto h-[145px] w-full">
                <Image
                  src={product.images[0]}
                  alt={product.name}
                  fill
                  sizes="(max-width: 1024px) 245px, 20vw"
                  className="
            object-contain
            transition-transform
            duration-300
            group-hover:scale-[1.04]
          "
                />
              </div>
              <div className="card-body p-4 gap-2">
                <span className="badge badge-ghost badge-xs text-base-content/50 uppercase tracking-wide">
                  {product.category}
                </span>

                <h3 className="font-semibold text-sm text-primary leading-snug line-clamp-2">
                  {product.name}
                </h3>

                <p className="text-xs text-base-content/60 line-clamp-2">
                  {product.shortDescription}
                </p>

                <div className="flex items-center justify-between mt-2">
                  <span className="btn btn-ghost btn-xs text-primary">
                    View →
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}
