"use client";

import Link from "next/link";
import { site } from "@/lib/site";

const field = "mt-1 w-full rounded-lg border border-border bg-white px-4 py-3 text-base text-ink";

export function EnquiryForm() {
  function send(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const get = (key: string) => String(data.get(key) ?? "").trim();
    const subject = `Security enquiry from ${get("name")}`;
    const body = [
      `Name: ${get("name")}`,
      `Company: ${get("company")}`,
      `Phone: ${get("phone")}`,
      `Site location: ${get("location")}`,
      "",
      "Cover needed:",
      get("cover"),
    ].join("\r\n");
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <form onSubmit={send} className="mt-12 rounded-2xl border border-border bg-neutral-50 p-6 sm:p-8">
      <h2 className="text-xl font-bold text-navy">Ask for a quote</h2>
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <label className="text-sm font-semibold">Your name<input name="name" required autoComplete="name" className={field} /></label>
        <label className="text-sm font-semibold">Company<input name="company" autoComplete="organization" className={field} /></label>
        <label className="text-sm font-semibold">Phone<input name="phone" type="tel" autoComplete="tel" className={field} /></label>
        <label className="text-sm font-semibold">Site location<input name="location" required className={field} /></label>
        <label className="text-sm font-semibold sm:col-span-2">Cover needed<textarea name="cover" required rows={4} className={field} /></label>
      </div>
      <button type="submit" className="mt-5 rounded-lg bg-red px-7 py-4 font-bold text-white transition hover:opacity-90">
        Create email
      </button>
      <p className="mt-3 text-sm text-muted">
        This opens your email app with your enquiry filled in. Press send there to reach us.
        If nothing opens, email {site.email}. See our{" "}
        <Link href="/privacy" className="font-semibold text-red underline">privacy notice</Link>.
      </p>
    </form>
  );
}
