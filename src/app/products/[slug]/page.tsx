import { Suspense } from "react";
import { notFound } from "next/navigation";
import ProductGallery from "./ProductGallery";
import ProductEnquiryBanner from "@/components/ProductEnquiryBanner";
import products from "@/data/products.json";
import Header from "@/components/Header";

export async function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export default function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <div className="bg-base-100 min-h-screen">
      <Header />

      <main className="max-w-7xl mx-auto px-4 lg:px-8 py-12">
        <Suspense fallback={<ProductSkeleton />}>
          <ProductContent params={params} />
        </Suspense>
      </main>
    </div>
  );
}

async function ProductContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = products.find((p) => p.slug === slug);

  if (!product) notFound();

  return (
    <>
      {/* Breadcrumb */}
      <div className="text-sm breadcrumbs mb-8 text-base-content/60">
        <ul>
          <li>
            <a href="/">Home</a>
          </li>
          <li>
            <a href="/products">Products</a>
          </li>
          <li>{product.name}</li>
        </ul>
      </div>

      {/* Product layout */}
      <div className="grid lg:grid-cols-2 gap-12">
        {/* Left: Image gallery */}
        <ProductGallery images={product.images} name={product.name} />

        {/* Right: Details */}
        <div className="flex flex-col gap-6">
          {/* Category badge */}
          <div>
            <span className="badge badge-outline badge-accent text-xs tracking-wider uppercase">
              {product.category}
            </span>
          </div>

          {/* Name */}
          <h1 className="text-3xl font-bold text-primary leading-tight">
            {product.name}
          </h1>

          {/* Short description */}
          <p className="text-base-content/70 leading-7">
            {product.description}
          </p>

          {/* Properties list */}
          <div>
            <h3 className="font-semibold text-primary mb-3">Key Features</h3>
            <ul className="space-y-2">
              {product.properties.map((prop, i) => (
                <li
                  key={i}
                  className="flex items-start gap-2 text-sm text-base-content/80"
                >
                  <span className="mt-1 text-success font-bold">✓</span>
                  <span>{prop}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Divider */}
          <div className="divider my-1" />

          {/* Trust badges */}
          <div className="grid grid-cols-3 gap-3 text-center">
            {[
              { label: "Quality Assured", icon: "🏅" },
              { label: "GMP Certified", icon: "✅" },
              { label: "FSSAI Approved", icon: "🇮🇳" },
            ].map((b) => (
              <div
                key={b.label}
                className="rounded-xl border border-base-300 bg-base-50 p-3 text-xs font-medium text-base-content/70"
              >
                <div className="text-2xl mb-1">{b.icon}</div>
                {b.label}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Enquiry banner */}
      <ProductEnquiryBanner slug={product.slug} />
    </>
  );
}

function ProductSkeleton() {
  return (
    <>
      <div className="text-sm breadcrumbs mb-8 text-base-content/60">
        <ul>
          <li>Home</li>
          <li>Products</li>
          <li className="skeleton h-4 w-24 inline-block" />
        </ul>
      </div>

      <div className="grid lg:grid-cols-2 gap-12">
        <div className="skeleton aspect-square w-full rounded-2xl" />

        <div className="flex flex-col gap-6">
          <div className="skeleton h-5 w-24" />
          <div className="skeleton h-10 w-3/4" />
          <div className="skeleton h-24 w-full" />
          <div className="skeleton h-40 w-full" />
          <div className="divider my-1" />
          <div className="grid grid-cols-3 gap-3">
            <div className="skeleton h-24 w-full rounded-xl" />
            <div className="skeleton h-24 w-full rounded-xl" />
            <div className="skeleton h-24 w-full rounded-xl" />
          </div>
        </div>
      </div>
    </>
  );
}
