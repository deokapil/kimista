import Header from "@/components/Header";

export default function AboutPage() {
  return (
    <div className="bg-base-100 min-h-screen">
      <Header />

      {/* Hero */}
      <section className="bg-cyan-700 text-primary-content py-20">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 text-center">
          <h1 className="text-5xl font-bold mb-4">About Kimista Pharma</h1>
          <p className="text-primary-content/80 max-w-2xl mx-auto text-lg">
            A healthcare company founded on science, built on trust, and driven
            by the belief that every patient deserves the very best.
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="badge badge-secondary badge-lg mb-4">
                About US
              </span>
              <h2 className="text-4xl font-bold text-primary mb-6">
                Delivering Healthcare That Makes a Difference
              </h2>
              <p className="text-base-content/70 leading-8 mb-4">
                Kimista is the brainchild of pharmaceutical professionals with a
                long and robust experience of developing and marketing
                dermatological solutions. The company has been built on the
                basis of a strong understanding of the solutions that
                dermatologists seek for the skin and hair issues. We are in
                perfect sync with the doctors’ search for the best medical
                solutions for their patients.
              </p>
            </div>

            <div className="rounded-2xl bg-primary/5 border border-primary/20 p-10">
              <span className="badge badge-info badge-lg mb-4">
                Our Mission
              </span>
              <blockquote className="text-2xl font-semibold text-primary italic leading-relaxed">
                &ldquo;To develop and deliver innovative, evidence-based
                pediatric healthcare solutions that empower children to achieve
                their full developmental potential.&rdquo;
              </blockquote>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-primary text-primary-content">
        <div className="max-w-5xl mx-auto px-4 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">Our Core Values</h2>
          <div className="grid sm:grid-cols-3 gap-8 mt-10">
            {[
              {
                title: "Integrity",
                text: "We act with honesty in every interaction.",
              },
              {
                title: "Excellence",
                text: "We never compromise on quality or safety.",
              },
              {
                title: "Care",
                text: "The patient is at the heart of all we do.",
              },
            ].map((val) => (
              <div key={val.title} className="space-y-2">
                <h3 className="text-xl font-semibold text-secondary">
                  {val.title}
                </h3>
                <p className="text-primary-content/75 text-sm">{val.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
