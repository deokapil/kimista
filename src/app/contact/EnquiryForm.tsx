"use client";

import { useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useState } from "react";
import products from "@/data/products.json";

const schema = z.object({
  name: z.string().optional(),
  email: z.string().email("Invalid email").optional().or(z.literal("")),
  phone: z.string().min(1, "Phone number is required"),
  product: z.string().optional(),
  description: z.string().optional(),
});

type FormData = z.infer<typeof schema>;

export default function EnquiryForm() {
  const searchParams = useSearchParams();
  const defaultProduct = searchParams.get("product") ?? "any";

  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { product: defaultProduct },
  });

  async function onSubmit(data: FormData) {
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Failed");
      setStatus("sent");
      reset({ product: "any" });
    } catch {
      setStatus("error");
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
      {/* Name */}
      <div className="form-control">
        <label className="label">
          <span className="label-text font-medium">Name</span>
        </label>
        <input
          {...register("name")}
          type="text"
          placeholder="Your name"
          className="input input-bordered w-full"
        />
      </div>

      {/* Email */}
      <div className="form-control">
        <label className="label">
          <span className="label-text font-medium">Email</span>
        </label>
        <input
          {...register("email")}
          type="email"
          placeholder="your@email.com"
          className={`input input-bordered w-full ${errors.email ? "input-error" : ""}`}
        />
        {errors.email && (
          <label className="label">
            <span className="label-text-alt text-error">{errors.email.message}</span>
          </label>
        )}
      </div>

      {/* Phone – required */}
      <div className="form-control">
        <label className="label">
          <span className="label-text font-medium">
            Phone <span className="text-error">*</span>
          </span>
        </label>
        <input
          {...register("phone")}
          type="tel"
          placeholder="Your phone number"
          className={`input input-bordered w-full ${errors.phone ? "input-error" : ""}`}
        />
        {errors.phone && (
          <label className="label">
            <span className="label-text-alt text-error">{errors.phone.message}</span>
          </label>
        )}
      </div>

      {/* Product dropdown */}
      <div className="form-control">
        <label className="label">
          <span className="label-text font-medium">Product of Interest</span>
        </label>
        <select {...register("product")} className="select select-bordered w-full">
          <option value="any">Any</option>
          {products.map((p) => (
            <option key={p.id} value={p.slug}>
              {p.name}
            </option>
          ))}
        </select>
      </div>

      {/* Description */}
      <div className="form-control">
        <label className="label">
          <span className="label-text font-medium">Message</span>
        </label>
        <textarea
          {...register("description")}
          placeholder="Tell us how we can help..."
          rows={4}
          className="textarea textarea-bordered w-full resize-none"
        />
      </div>

      {/* Submit */}
      <button
        type="submit"
        disabled={status === "sending" || status === "sent"}
        className="btn btn-primary w-full"
      >
        {status === "sending" ? (
          <span className="loading loading-spinner loading-sm" />
        ) : status === "sent" ? (
          "Enquiry Sent!"
        ) : (
          "Send Enquiry"
        )}
      </button>

      {status === "sent" && (
        <div className="alert alert-success text-sm">
          Thank you! We will get back to you shortly.
        </div>
      )}
      {status === "error" && (
        <div className="alert alert-error text-sm">
          Something went wrong. Please try again or call us directly.
        </div>
      )}
    </form>
  );
}
