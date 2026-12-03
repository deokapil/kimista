"use client";

import { useState } from "react";

export function openEnquiry() {
  setTimeout(() => (document.getElementById("enquiry-dialog") as HTMLDialogElement | null)?.showModal(), 0);
}

export default function EnquiryDialog() {
  const [sent, setSent] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // TODO: POST new FormData(e.currentTarget) to /api/enquiry (Resend, SES, CRM...)
    setSent(true);
  }

  return (
    <dialog id="enquiry-dialog" className="modal" onClose={() => setSent(false)}>
      <div className="modal-box max-w-lg">
        <form method="dialog">
          <button className="btn btn-sm btn-circle btn-ghost absolute right-3 top-3" aria-label="Close">✕</button>
        </form>

        {sent ? (
          <div className="py-6">
            <h3 className="text-2xl font-semibold">Enquiry sent</h3>
            <p className="mt-2">Thank you. Our team will contact you within one working day.</p>
            <form method="dialog" className="mt-6"><button className="btn btn-primary">Close</button></form>
          </div>
        ) : (
          <form onSubmit={onSubmit} className="space-y-3">
            <h3 className="text-2xl font-semibold">Talk to our team</h3>
            <p className="text-sm">Tell us who you are and what you need. We will get back to you.</p>

            <label className="block">
              <span className="text-sm font-medium">Full name</span>
              <input name="name" required className="input input-bordered mt-1 w-full" autoComplete="name" />
            </label>

            <div className="grid gap-3 sm:grid-cols-2">
              <label className="block">
                <span className="text-sm font-medium">I am a</span>
                <select name="role" required defaultValue="" className="select select-bordered mt-1 w-full">
                  <option value="" disabled>Select</option>
                  <option>Dermatologist</option>
                  <option>Distributor or stockist</option>
                  <option>Hospital or clinic</option>
                  <option>Other</option>
                </select>
              </label>
              <label className="block">
                <span className="text-sm font-medium">Phone</span>
                <input name="phone" type="tel" required className="input input-bordered mt-1 w-full" autoComplete="tel" />
              </label>
            </div>

            <label className="block">
              <span className="text-sm font-medium">City</span>
              <input name="city" className="input input-bordered mt-1 w-full" autoComplete="address-level2" />
            </label>

            <label className="block">
              <span className="text-sm font-medium">Message</span>
              <textarea name="message" rows={3} className="textarea textarea-bordered mt-1 w-full" />
            </label>

            <button type="submit" className="btn btn-primary w-full">Send enquiry</button>
          </form>
        )}
      </div>
      <form method="dialog" className="modal-backdrop"><button aria-label="Close">close</button></form>
    </dialog>
  );
}
