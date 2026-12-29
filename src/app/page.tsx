import Link from "next/link";
import Image from "next/image";
import { Mail, Phone, HardHat, Warehouse, Store, Ticket, DoorClosed, Building2, ShieldCheck, Car, KeyRound, Cctv, ChevronDown } from "lucide-react";
import { site, services } from "@/lib/site";

const highlights = [
  "SIA-licensed officers",
  "CCTV-licensed operators",
  "Coventry based",
  "UK-wide cover",
];

const sectors = [
  { title: "Construction sites", icon: HardHat, text: "Guards and patrols for plant, tools and materials left overnight." },
  { title: "Warehouses and yards", icon: Warehouse, text: "Gate duties, patrols and key holding for stock and vehicles." },
  { title: "Retail and offices", icon: Store, text: "Front-of-house and access-control cover during opening hours." },
  { title: "Events", icon: Ticket, text: "Stewards and security officers for private and public events." },
  { title: "Vacant property", icon: DoorClosed, text: "Scheduled and random patrol visits to empty buildings." },
  { title: "Property managers", icon: Building2, text: "Patrols and key holding across the sites you look after." },
];

const photos: Record<string, { src: string; alt: string; position: string }> = {
  "Static Guarding": { src: "/photos/static-guarding.jpg", alt: "Security officer using a radio", position: "object-[center_65%]" },
  "Key Holding": { src: "/photos/key-holding.jpg", alt: "Officer unlocking a gate with a set of keys", position: "object-center" },
  "CCTV Monitoring": { src: "/photos/cctv-monitoring.jpg", alt: "Security officer watching CCTV screens", position: "object-center" },
  "Event Security": { src: "/photos/event-security.jpg", alt: "Stewards checking tickets at an event entrance", position: "object-center" },
};

const serviceStyles = [
  { icon: ShieldCheck, panel: "bg-navy" },
  { icon: Car, panel: "bg-red" },
  { icon: KeyRound, panel: "bg-ink" },
  { icon: Cctv, panel: "bg-navy" },
  { icon: Ticket, panel: "bg-red" },
  { icon: Building2, panel: "bg-ink" },
];

const steps = [
  { title: "1. Tell us about your site", text: "Call or email with the location, hours and concerns." },
  { title: "2. We visit", text: "We look at the site and agree what cover is needed." },
  { title: "3. You get a written quote", text: "Clear hours, duties and price before anything starts." },
];

export default function HomePage() {
  return (
    <>
      <section className="relative overflow-hidden bg-[#f0f0ee]">
        <svg aria-hidden viewBox="0 0 1200 500" preserveAspectRatio="none" className="absolute inset-0 h-full w-full text-navy/10">
          {Array.from({ length: 12 }, (_, i) => (
            <path key={i} d={`M0 ${60 + i * 14} C 300 ${i * 20 - 40}, 600 ${470 - i * 12}, 1200 ${110 + i * 18}`} fill="none" stroke="currentColor" strokeWidth="2" />
          ))}
        </svg>
        <div className="relative mx-auto flex max-w-5xl flex-col items-center px-4 py-16 text-center sm:px-6 lg:py-20">
          <p className="text-sm font-bold uppercase tracking-[0.14em] text-red">Based in Coventry, covering the UK</p>
          <h1 className="mt-6 text-4xl font-medium leading-tight text-navy sm:text-6xl lg:text-7xl">{site.tagline}</h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
            SIA-licensed officers, including CCTV-licensed operators, for business premises, construction sites and warehouses.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-3 font-bold">
            <a href="#services" className="inline-flex items-center gap-2 rounded-full bg-navy px-8 py-4 text-white transition hover:opacity-90">
              Explore our services <ChevronDown aria-hidden className="h-5 w-5" />
            </a>
            <Link href="/contact" className="rounded-full border-2 border-navy px-8 py-3.5 text-navy transition hover:bg-navy/5">
              Request a site visit
            </Link>
          </div>
        </div>
      </section>

      <div className="relative h-72 bg-[#f0f0ee] sm:h-[28rem] lg:h-[36rem]">
        <Image
          src="/photos/hero-guard.jpg"
          alt="Officer in a Genius Sales & Services high-visibility vest in an office reception"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[60%_10%]"
        />
      </div>

      <section className="bg-red text-white">
        <ul className="mx-auto flex max-w-6xl flex-wrap justify-center gap-x-16 gap-y-3 px-4 py-6 font-bold sm:px-6">
          {highlights.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section id="services" className="scroll-mt-28 bg-neutral-50">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <h2 className="text-center text-3xl font-medium text-navy sm:text-5xl">What we offer</h2>
          <div className="mt-12 grid gap-8 md:grid-cols-2">
            {services.map((service, i) => {
              const { icon: Icon, panel } = serviceStyles[i % serviceStyles.length];
              const photo = photos[service.title];
              return (
                <article key={service.title} className="flex flex-col overflow-hidden bg-white shadow-sm">
                  <div className="relative flex h-72 items-center justify-center bg-[#f0f0ee]">
                    {photo ? (
                      <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 768px) 560px, 100vw" className={`object-cover ${photo.position}`} />
                    ) : (
                      <Icon aria-hidden strokeWidth={1.2} className="h-24 w-24 text-navy" />
                    )}
                  </div>
                  <div className={`flex flex-1 flex-col items-start p-8 text-white ${panel}`}>
                    <p className="text-xs font-bold uppercase tracking-wider text-white/70">Service</p>
                    <h3 className="mt-3 text-2xl font-medium">{service.title}</h3>
                    <p className="mt-3 leading-relaxed text-white/85">{service.description}</p>
                    <details className="group mt-6 w-full">
                      <summary className="inline-flex cursor-pointer list-none items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-navy transition hover:opacity-90 [&::-webkit-details-marker]:hidden">
                        Info <ChevronDown aria-hidden className="h-4 w-4 transition group-open:rotate-180" />
                      </summary>
                      <p className="mt-4 leading-relaxed text-white/90">{service.info}</p>
                    </details>
                  </div>
                </article>
              );
            })}
          </div>
          <p className="mt-6 text-center text-xs text-muted">Photos are for illustration.</p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pt-20 sm:px-6">
        <h2 className="text-3xl font-extrabold text-navy">Who we protect</h2>
        <div className="mt-9 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {sectors.map((sector) => (
            <div key={sector.title} className="rounded-2xl border border-border border-l-4 border-l-red p-6">
              <sector.icon aria-hidden className="h-8 w-8 text-red" />
              <h3 className="mt-4 text-lg font-bold text-navy">{sector.title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{sector.text}</p>
            </div>
          ))}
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
            <h2 className="text-3xl font-extrabold">How can we help?</h2>
            <p className="mt-3 text-white/80">
              We also welcome enquiries from experienced, licensed security professionals.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 font-bold">
            <a href={`tel:${site.phone.replace(/\s+/g, "")}`} className="inline-flex items-center gap-2 rounded-full bg-red px-6 py-4">
              <Phone className="h-4 w-4" />
              {site.phoneDisplay}
            </a>
            <a href={`mailto:${site.email}`} className="inline-flex items-center gap-2 break-all rounded-full bg-white px-6 py-4 text-navy">
              <Mail className="h-4 w-4 shrink-0" />
              {site.email}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
