import Link from "next/link";
import products from "@/data/products.json";

export default function Footer() {
  return (
    <footer className="bg-primary text-primary-content mt-auto">
      {/* Upper footer */}
      <div className="max-w-7xl mx-auto px-4 lg:px-8 py-14">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="space-y-4 lg:col-span-1">
            <Link href="/" className="flex items-center gap-3">
              <img
                src="/logo-s.png"
                alt="Grovat Healthcare"
                className="h-12 w-auto brightness-0 invert"
              />
              <div>
                <div className="text-2xl font-bold">GROVAT</div>
                <div className="text-xs tracking-widest text-primary-content/70">
                  HEALTHCARE PVT LTD
                </div>
              </div>
            </Link>
            <p className="text-primary-content/70 text-sm leading-6">
              Grovat Healthcare is committed to delivering dependable,
              innovative, and high-quality pharmaceutical and nutraceutical
              products across India.
            </p>
            <div className="flex gap-3">
              <a
                href="https://www.facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="btn btn-circle btn-sm btn-ghost border border-primary-content/20 hover:bg-primary-content/10"
              >
                f
              </a>
              <a
                href="https://www.instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="btn btn-circle btn-sm btn-ghost border border-primary-content/20 hover:bg-primary-content/10 text-xs"
              >
                in
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="font-semibold text-secondary mb-4 tracking-wide uppercase text-sm">
              Navigation
            </h3>
            <ul className="space-y-2 text-sm text-primary-content/75">
              <li>
                <Link
                  href="/"
                  className="hover:text-secondary transition-colors"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="hover:text-secondary transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/products"
                  className="hover:text-secondary transition-colors"
                >
                  Products
                </Link>
              </li>
              <li>
                <Link
                  href="/certifications"
                  className="hover:text-secondary transition-colors"
                >
                  Certifications
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="hover:text-secondary transition-colors"
                >
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Products */}
          <div>
            <h3 className="font-semibold text-secondary mb-4 tracking-wide uppercase text-sm">
              Our Products
            </h3>
            <ul className="space-y-2 text-sm text-primary-content/75">
              {products.map((p) => (
                <li key={p.id}>
                  <Link
                    href={`/products/${p.slug}`}
                    className="hover:text-secondary transition-colors"
                  >
                    {p.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact info */}
          <div>
            <h3 className="font-semibold text-secondary mb-4 tracking-wide uppercase text-sm">
              Contact Info
            </h3>
            <ul className="space-y-3 text-sm text-primary-content/75">
              <li className="leading-5">
                218B Pala Building, Empire Centrum,
                <br />K B Road, Ambernath West – 421 503
              </li>
              <li>
                <span className="text-primary-content/50">Email: </span>
                <a
                  href="mailto:Info@grovathealthcare.com"
                  className="hover:text-secondary transition-colors"
                >
                  Info@grovathealthcare.com
                </a>
              </li>
              <li>
                <span className="text-primary-content/50">Phone: </span>
                <a
                  href="tel:+91 8355918171"
                  className="hover:text-secondary transition-colors"
                >
                  +91 8355918171
                </a>
              </li>
              <li>
                <span className="text-primary-content/50">Phone: </span>
                <a
                  href="tel:+91 8299061875"
                  className="hover:text-secondary transition-colors"
                >
                  +91 8299061875
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Lower footer */}
      <div className="border-t border-primary-content/10">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-primary-content/50">
          <p>
            Copyright &copy; {new Date().getFullYear()} Grovat Healthcare
            Private Limited. All Rights Reserved.
          </p>
          <p>
            <Link
              href="/contact"
              className="hover:text-secondary transition-colors"
            >
              Enquire Now
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
