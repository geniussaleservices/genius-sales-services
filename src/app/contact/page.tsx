import type { Metadata } from "next";
import { Mail, Phone, MapPin, MessageCircle } from "lucide-react";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: `Contact | ${site.name}`,
};

export default function ContactPage() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-20 sm:px-6">
      <div className="rounded-2xl border border-border bg-neutral-50 p-8 text-center sm:p-12">
        <h1 className="text-3xl font-bold text-navy sm:text-4xl">Ask for a quote</h1>
        <p className="mt-4 text-muted">
          Email us, message us on WhatsApp or ring us. Tell us the site location and the cover you need.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 font-bold sm:flex-row">
          <a
            href={`mailto:${site.email}?subject=${encodeURIComponent("Quote request")}`}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-navy px-7 py-4 text-white transition hover:opacity-90"
          >
            <Mail aria-hidden className="h-5 w-5" /> Email us
          </a>
          <a
            href={`https://wa.me/${site.whatsappNumber}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0f7a41] px-7 py-4 text-white transition hover:opacity-90"
          >
            <MessageCircle aria-hidden className="h-5 w-5" /> WhatsApp us
          </a>
          <a
            href={`tel:${site.phone.replace(/\s+/g, "")}`}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-red px-7 py-4 text-white transition hover:opacity-90"
          >
            <Phone aria-hidden className="h-5 w-5" /> Ring us
          </a>
        </div>
        <p className="mt-6 text-sm text-muted">
          <span className="block">{site.phoneDisplay}</span>
          <span className="block break-all">{site.email}</span>
        </p>
      </div>

      <div className="mt-6 flex items-center justify-center gap-2 text-sm text-muted">
        <MapPin className="h-4 w-4 text-red" />
        {site.addressLine}
      </div>
    </section>
  );
}
