import products from "@/data/products.json";

export default function Products() {
  return (
    <section id="products" className="py-24">
      <div className="mx-auto max-w-6xl px-5">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="max-w-xl text-4xl font-semibold sm:text-5xl">Our dermatology range</h2>
          <p className="max-w-sm">Treatments and daily care for the skin and hair concerns doctors see most.</p>
        </div>

        <ul className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-teal-100 bg-teal-100 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((p) => (
            <li key={p.slug} className="group bg-white">
              <a href={`/products/${p.slug}`} className="flex h-full flex-col p-7 transition-colors hover:bg-teal-50">
                <div className="flex h-36 items-center justify-center rounded-xl bg-navy-50 transition-colors group-hover:bg-white">
                  {p.images[0] ? (
                    <img
                      src={p.images[0]}
                      alt={p.name}
                      className="h-full w-full object-contain p-2"
                    />
                  ) : (
                    <span className="text-sm text-navy-400">No image</span>
                  )}
                </div>
                <p className="mt-5 text-sm font-medium text-teal-700">{p.category}</p>
                <h3 className="mt-1 text-xl font-semibold">{p.name}</h3>
                <p className="mt-2 flex-1">{p.shortDescription}</p>
                <span className="mt-4 font-medium text-navy-700 underline-offset-4 group-hover:underline">View product</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
