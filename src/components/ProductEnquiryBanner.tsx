import Link from "next/link";

export default function ProductEnquiryBanner({ slug }: { slug: string }) {
  return (
    <div className="mt-12 rounded-2xl bg-primary/5 border border-primary/20 p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
      <div>
        <h3 className="text-xl font-bold text-primary mb-1">
          Want to know more about this product?
        </h3>
        <p className="text-base-content/60 text-sm">
          Our team is happy to answer any questions or help you place an order.
        </p>
      </div>
      <Link
        href={`/contact?product=${slug}`}
        className="btn btn-primary btn-lg flex-shrink-0"
      >
        Contact Us
      </Link>
    </div>
  );
}
