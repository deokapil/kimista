import Image from "next/image";
import Link from "next/link";

const products = [
  {
    name: "NeuOmega DHA",
    image: "/products/nueomega.jpeg",
    description:
      "Algae sourced Omega-3 DHA for brain development and cognitive support.",
    accent: "#75b943",
    slug: "neuomega-syrup-and-drop",
  },
  {
    name: "Cognishine",
    image: "/products/congnishine.jpeg",
    description:
      "L-Carnosine to support synaptogenesis and neurocognitive function.",
    accent: "#8050a8",
    slug: "cognishine-syrup",
  },
  {
    name: "HistaGro",
    image: "/products/histagro.jpeg",
    description:
      "Iron(III) Histidine for better absorption and enhanced cerebral oxygenation.",
    accent: "#d94444",
    slug: "histagro-iron-histidine-liquid",
  },
  {
    name: "DailyGem",
    image: "/products/dailygem.jpeg",
    description:
      "Complete multivitamin formula for growth, immunity & vitality.",
    accent: "#e9a033",
    slug: "dailygem-syrup",
  },
  {
    name: "Grobiotics Probiotic & L-Glutamine Sachet",
    image: "/products/grobiotic-satchet.jpeg",
    description:
      "Probiotic blend containing 10 billion CFU with L-glutamine 250 mg, formulated to support gut microbiota balance and the microbiota-gut-brain axis.",
    accent: "#e9a033",
    slug: "grobiotics-probiotic-l-glutamine-sachet",
  },
];

export default function SignatureProducts() {
  return (
    <section className="w-full bg-base-200 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Heading */}
        <div className="mb-5 text-center">
          <h2 className="text-2xl font-bold tracking-tight text-[#12345b] sm:text-3xl">
            Our Signature Products
          </h2>

          <div className="mx-auto mt-2 h-[3px] w-8 rounded-full bg-[#78bf45]" />
        </div>

        {/* Products */}
        <div
          className="
            flex gap-4 overflow-x-auto pb-4
            snap-x snap-mandatory
            scrollbar-hide
            lg:grid lg:grid-cols-4
            lg:overflow-visible
          "
        >
          {products.map((product) => (
            <ProductCard key={product.name} {...product} />
          ))}
        </div>
      </div>
    </section>
  );
}

type ProductCardProps = {
  name: string;
  image: string;
  description: string;
  accent: string;
  slug: string;
};

function ProductCard({
  name,
  image,
  description,
  accent,
  slug,
}: ProductCardProps) {
  return (
    <article
      className="
        group
        relative
        flex
        min-w-[245px]
        snap-start
        flex-col
        overflow-hidden
        rounded-xl
        border border-[#e7eaed]
        bg-white
        px-5
        pb-4
        pt-3
        shadow-[0_2px_10px_rgba(0,0,0,0.07)]
        transition-all
        duration-300
        hover:-translate-y-1
        hover:shadow-[0_8px_25px_rgba(0,0,0,0.10)]
        lg:min-w-0
      "
    >
      {/* Product image */}
      <div className="relative mx-auto h-[145px] w-full">
        <Image
          src={image}
          alt={name}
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

      {/* Product name */}
      <h3
        className="mt-1 text-center text-[18px] font-semibold"
        style={{ color: accent }}
      >
        {name}
      </h3>

      {/* Description */}
      <p className="mt-1 min-h-[52px] text-center text-[12px] leading-[1.5] text-[#333]">
        {description}
      </p>

      {/* Learn More */}
      <div className="mt-auto pt-3 text-center">
        <Link
          href={`/products/${slug.toLowerCase().replace(/\s+/g, "-")}`}
          className="
            inline-flex
            items-center
            gap-2
            text-[12px]
            font-medium
            transition-opacity
            hover:opacity-70
          "
          style={{ color: accent }}
        >
          Learn More
          <span className="text-[18px] leading-none">→</span>
        </Link>
      </div>
    </article>
  );
}
