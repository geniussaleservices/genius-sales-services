import type { Metadata } from "next";
import Link from "next/link";
import { Eyebrow } from "@/components/site/Eyebrow";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: `About & FAQ | ${site.name}`,
};

const faqs = [
  { q: "Which areas do you cover?", a: "We are based in Coventry and take enquiries from across the UK. Tell us where your site is and we will confirm whether we can cover it." },
  { q: "Are your officers licensed?", a: "Our officers are SIA licensed. Ask us for licence details for the officers proposed for your site, and check them on the SIA public register." },
  { q: "How soon can you start?", a: "It depends on your site, the hours and the type of cover. We agree a start date with you in writing after the site visit." },
  { q: "How does a quote work?", a: "You tell us about the site, we visit, and you receive a written quote showing hours, duties and price before anything starts." },
  { q: "Can you cover a one-off event or short job?", a: "Get in touch with the date, location and expected numbers, and we will tell you what we can offer." },
];

export default function AboutPage() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-20 sm:px-6">
      <div className="flex flex-col items-center text-center">
        <Eyebrow>About</Eyebrow>
        <h1 className="mt-4 text-3xl font-bold text-navy sm:text-4xl">A new Coventry security company</h1>
      </div>
      <div className="mt-8 space-y-4 leading-relaxed text-muted">
        <p>
          {site.name} was registered in {site.registeredIn} in October 2026. We provide
          SIA-licensed officers for business premises, construction sites and warehouses.
        </p>
        <p>
          Before any work starts we visit your site and put the hours, duties and price
          in writing, so you know what you are getting.
        </p>
      </div>

      <h2 className="mt-14 text-2xl font-extrabold text-navy">Common questions</h2>
      <div className="mt-6 space-y-3">
        {faqs.map((faq) => (
          <details key={faq.q} className="rounded-xl border border-border bg-white p-5 shadow-sm">
            <summary className="cursor-pointer font-bold text-ink">{faq.q}</summary>
            <p className="mt-3 leading-relaxed text-muted">{faq.a}</p>
          </details>
        ))}
      </div>

      <Link href="/contact" className="mt-10 inline-block rounded-lg bg-red px-7 py-4 font-bold text-white transition hover:opacity-90">
        Request a site visit
      </Link>
    </section>
  );
}
