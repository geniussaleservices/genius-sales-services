import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: `Privacy notice | ${site.name}`,
};

const sections = [
  { title: "Who we are", text: `${site.legalName}. Contact us about your data at ${site.email}.` },
  { title: "What we collect", text: "What you send us by email, phone or the enquiry form, such as your name, company, contact details, site location and the cover you need. The form creates an email in your own email app and this website does not store it. Our hosting provider may record technical data, such as your IP address, to run and protect the site." },
  { title: "Business contact", text: "We may email businesses at published business addresses to tell them about our services. We use our legitimate interest in finding customers. Reply \"no thanks\" at any time and we will stop." },
  { title: "Why we use it and how long we keep it", text: "To answer you, prepare quotes and provide any agreed service, based on our legitimate interests or steps towards a contract. We keep it only as long as needed for that and for our legal record keeping. Our email and hosting providers process it for us, and we do not sell it." },
  { title: "Your rights", text: "You can ask to see, correct or delete your data, or object to how we use it. You can also complain to the Information Commissioner's Office at ico.org.uk." },
];

export default function PrivacyPage() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-20 sm:px-6">
      <h1 className="text-3xl font-bold text-navy sm:text-4xl">Privacy notice</h1>
      {sections.map((section) => (
        <div key={section.title} className="mt-8">
          <h2 className="text-xl font-bold text-ink">{section.title}</h2>
          <p className="mt-2 leading-relaxed text-muted">{section.text}</p>
        </div>
      ))}
    </section>
  );
}
