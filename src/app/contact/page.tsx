import React from "react";
import { Suspense } from "react";
import EnquiryForm from "./EnquiryForm";
import Header from "@/components/Header";

import { site } from "@/lib/content";

export const metadata = {
  title: "Contact Us | Grovat Healthcare",
  description: "Get in touch with Grovat Healthcare. Send us an enquiry.",
};

export default function ContactPage() {
  return (
    <div className="bg-base-100 min-h-screen">
      <Header />

      {/* Header */}
      <section className="bg-primary text-primary-content py-14">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 text-center">
          <div className="text-4xl font-bold mb-3 text-white">Contact Us</div>
          <p className="text-primary-content/80 max-w-lg mx-auto">
            Have a question or want to place an order? We&apos;re here to help.
          </p>
        </div>
      </section>

      <main className="max-w-7xl mx-auto px-4 lg:px-8 py-16">
        <div className="grid lg:grid-cols-2 gap-14">
          {/* Contact details */}
          <div className="space-y-8">
            <div>
              <h2 className="text-2xl font-bold text-primary mb-6">
                Get In Touch
              </h2>
              <p className="text-base-content/70 leading-7">
                Reach out to us with any queries about our products,
                partnerships, or distribution. Our team responds within one
                business day.
              </p>
            </div>

            <div className="space-y-5">
              {/* Address */}
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
                  📍
                </div>
                <div>
                  <p className="font-semibold text-primary mb-1">Address</p>
                  <p className="text-base-content/70 text-sm leading-6">
                    {site.address.map((line, i) => (
                      <React.Fragment key={i}>
                        {line}
                        {i < site.address.length - 1 && <br />}
                      </React.Fragment>
                    ))}
                  </p>
                </div>
              </div>

              {/* Email */}
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
                  ✉️
                </div>
                <div>
                  <p className="font-semibold text-primary mb-1">Email</p>
                  <a
                    href="mailto:Info@grovathealthcare.com"
                    className="text-secondary hover:underline text-sm"
                  >
                    kimistapharmaceuticals@gmail.com
                  </a>
                </div>
              </div>

              {/* Phone */}
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
                  📞
                </div>
                <div>
                  <p className="font-semibold text-primary mb-1">Phone</p>
                  <a
                    href="tel:+919899487358"
                    className="text-secondary hover:underline text-sm"
                  >
                    91 9899487358
                  </a>
                </div>
              </div>
            </div>

            {/* Map placeholder */}
            <div className="rounded-2xl bg-base-200 border border-base-300 h-56 flex items-center justify-center text-base-content/40 text-sm">
              Map
            </div>
          </div>

          {/* Enquiry form */}
          <div className="card bg-base-100 border border-base-300 shadow-lg">
            <div className="card-body">
              <h2 className="card-title text-2xl text-primary mb-2">
                Send an Enquiry
              </h2>
              <p className="text-base-content/60 text-sm mb-4">
                Fields marked <span className="text-error">*</span> are
                mandatory.
              </p>
              <Suspense fallback={<div className="loading loading-spinner" />}>
                <EnquiryForm />
              </Suspense>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
