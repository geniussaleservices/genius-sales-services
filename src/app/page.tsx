import Link from "next/link";
import Image from "next/image";
import { Mail, Phone } from "lucide-react";
import { site, services } from "@/lib/site";

const highlights = [
  "SIA-licensed officers",
  "CCTV-licensed operators",
  "Coventry based",
  "UK-wide cover",
];

const steps = [
  { title: "1. Tell us about your site", text: "Call or email with the location, hours and concerns." },
  { title: "2. We visit", text: "We look at the site and agree what cover is needed." },
  { title: "3. You get a written quote", text: "Clear hours, duties and price before anything starts." },
];

export default function HomePage() {
  return (
    <>
      <section className="bg-navy text-white">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-12 px-4 py-20 sm:px-6 lg:flex-row lg:justify-between lg:py-24">
          <div className="max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-[0.14em] text-red-200">
              Based in Coventry, covering the UK
            </p>
            <h1 className="mt-5 text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
              {site.tagline}
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-white/80">
              SIA-licensed officers, including CCTV-licensed operators, for
              business premises, construction sites and warehouses.
            </p>
            <div className="mt-8 flex flex-wrap gap-3 font-bold">
              <Link href="/contact" className="rounded-lg bg-red px-7 py-4 transition hover:opacity-90">
                Request a site visit
              </Link>
              <Link href="/services" className="rounded-lg border-2 border-white px-7 py-3.5 transition hover:bg-white/10">
                View services
              </Link>
            </div>
          </div>
          <div className="flex aspect-square w-64 shrink-0 items-center justify-center rounded-full bg-white sm:w-80">
            <Image src="/logo-shield.png" alt="Genius Sales & Services shield logo" width={512} height={512} preload className="w-3/4" />
          </div>
        </div>
      </section>

      <section className="bg-red text-white">
        <ul className="mx-auto flex max-w-6xl flex-wrap justify-center gap-x-16 gap-y-3 px-4 py-6 font-bold sm:px-6">
          {highlights.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section className="bg-neutral-50">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <h2 className="text-3xl font-extrabold text-navy">What we offer</h2>
          <div className="mt-9 grid gap-6 md:grid-cols-3">
            {services.slice(0, 3).map((service) => (
              <div key={service.title} className="rounded-2xl bg-white p-8 shadow-sm">
                <h3 className="text-xl font-bold text-navy">{service.title}</h3>
                <p className="mt-3 leading-relaxed text-muted">{service.description}</p>
              </div>
            ))}
          </div>
          <Link href="/services" className="mt-8 inline-block font-bold text-red hover:underline">
            See all services →
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <h2 className="text-3xl font-extrabold text-navy">How we start</h2>
        <div className="mt-9 grid gap-8 md:grid-cols-3">
          {steps.map((step) => (
            <div key={step.title} className="border-t-4 border-red pt-5">
              <h3 className="text-xl font-bold">{step.title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{step.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-navy text-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-16 sm:px-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-3xl font-extrabold">Need cover for your site?</h2>
            <p className="mt-3 text-white/80">
              We also welcome enquiries from experienced, licensed security professionals.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 font-bold">
            <a href={`tel:${site.phone.replace(/\s+/g, "")}`} className="inline-flex items-center gap-2 rounded-lg bg-red px-6 py-4">
              <Phone className="h-4 w-4" />
              {site.phoneDisplay}
            </a>
            <a href={`mailto:${site.email}`} className="inline-flex items-center gap-2 break-all rounded-lg bg-white px-6 py-4 text-navy">
              <Mail className="h-4 w-4 shrink-0" />
              {site.email}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
