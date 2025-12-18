"use client";

import React from "react";
import Link from "next/link";
import { AuroraBackground } from "@/components/ui/aurora-background";
import { useGetQuote } from "@/components/GetQuoteContext";

const contactHighlights = [
  { title: "Walk with us", body: "We're here to help you achieve your business goals with expert guidance and tailored solutions." },
  { title: "Talk with us", body: "Have a project in mind? Let's discuss how we can bring it to life together." },
  { title: "Write to us", body: "Would you like to text us? Send your brief and we'll reply promptly." },
];

export default function ContactPage() {
  const { openForm } = useGetQuote();
  
  return (
    <AuroraBackground>
      <main className="min-h-screen text-white">
      <section className="relative overflow-hidden px-4 py-24">
        <div className="absolute inset-0 opacity-30 bg-[radial-gradient(circle_at_top,_rgba(59,130,246,0.25),_transparent_45%)]" />
        <div className="relative z-10 max-w-5xl mx-auto space-y-8 text-center">
          <p className="text-sm uppercase tracking-[0.4em] text-blue-400">Get in Touch</p>
          <h1 className="text-4xl md:text-6xl font-semibold font-playfair">
            Contact us
          </h1>
          <p className="text-lg text-neutral-300">
            Have questions or need assistance? Reach out to our team — we're here to help you every step of the way!
          </p>
          <div className="mx-auto flex max-w-lg flex-col gap-4 rounded-3xl border border-white/10 bg-white/5 p-6 text-left">
            <p className="text-sm uppercase text-neutral-400">Call us</p>
            <a href="tel:+15551234567" className="text-2xl font-semibold text-white hover:text-blue-400">
              (+1) 555-123-4567
            </a>
            <p className="text-sm uppercase text-neutral-400 pt-4">Email</p>
            <a href="mailto:hello@example.com" className="text-lg text-blue-300 underline">
              hello@example.com
            </a>
            <div className="pt-4">
              <button
                onClick={openForm}
                className="inline-flex items-center justify-center rounded-2xl border border-transparent bg-blue-500 px-5 py-3 text-sm font-semibold uppercase tracking-wide text-white transition hover:bg-blue-400"
              >
                Get a Quote
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 py-20">
        <div className="max-w-5xl mx-auto grid gap-6 md:grid-cols-3">
          {contactHighlights.map((item) => (
            <article
              key={item.title}
              className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-6 shadow-xl transition hover:border-blue-400/80"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-transparent pointer-events-none" />
              <div className="relative z-10 space-y-3">
                <h2 className="text-xl font-semibold">{item.title}</h2>
                <p className="text-sm text-neutral-300">{item.body}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="px-4 pb-20">
        <div className="max-w-5xl mx-auto rounded-3xl border border-white/10 bg-white/5 p-8 text-center shadow-xl">
          <p className="text-sm uppercase tracking-[0.4em] text-blue-400">Send us mail</p>
          <h3 className="pt-4 text-2xl font-semibold text-white">Let’s continue the conversation</h3>
          <p className="py-4 text-neutral-300">
            Drop us an email with your project brief and we&apos;ll respond with tailored next steps.
          </p>
          <a
            href="mailto:hello@example.com?subject=Send%20Us%20Mail"
            className="inline-flex items-center justify-center rounded-2xl border border-blue-400/60 bg-blue-500/90 px-6 py-3 text-sm font-semibold uppercase tracking-wide text-white transition hover:bg-blue-400"
          >
            Send us mail
          </a>
        </div>
      </section>

      <section className="px-4 py-20">
        <div className="max-w-5xl mx-auto rounded-3xl border border-white/10 bg-gradient-to-br from-blue-500/10 to-purple-500/10 p-8 shadow-2xl">
          <div className="flex flex-col gap-6 text-center">
            <h3 className="text-2xl font-semibold">Ready for next steps?</h3>
            <p className="text-neutral-200">
              Tell us about your challenge and we will craft a plan. Use the form below or email us directly to get started.
            </p>
            <div className="grid gap-4 md:grid-cols-2">
              <Link
                href="/services"
                className="rounded-2xl border border-white/20 bg-white/10 px-6 py-3 text-sm font-semibold uppercase tracking-wide text-white transition hover:border-blue-400/70 hover:bg-white/20"
              >
                View Services
              </Link>
              <a
                href="mailto:hello@example.com"
                className="rounded-2xl border border-transparent bg-blue-500 px-6 py-3 text-sm font-semibold uppercase tracking-wide text-white transition hover:bg-blue-400"
              >
                Email Us
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 py-16">
        <div className="max-w-5xl mx-auto text-center text-sm text-neutral-400">
          <p>Speak to our support team — we are available Monday to Friday, 09:00 AM – 06:00 PM IST.</p>
        </div>
      </section>

      <footer className="px-4 py-12 text-center text-xs text-neutral-500">
        © {new Date().getFullYear()} Alpha Digital. All rights reserved.
      </footer>
      </main>
    </AuroraBackground>
  );
}

