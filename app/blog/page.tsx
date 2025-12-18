"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AuroraBackground } from "@/components/ui/aurora-background";

function generateSlug(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

const blogPosts = [
  {
    title: "E-commerce Experiences That Convert",
    subtitle: "How smart UX and performance created a 150% boost in checkout completion",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&h=800&fit=crop&q=80",
    date: "2025-11-05",
    category: "Case Studies",
    slug: "ecommerce-experiences-that-convert",
  },
  {
    title: "Microinteractions for Mobile Loyalty",
    subtitle: "Small animations that drive adoption and retention in native apps",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1200&h=800&fit=crop&q=80",
    date: "2025-12-10",
    category: "Mobile",
    slug: "microinteractions-for-mobile-loyalty",
  },
  {
    title: "Decoupling Design Systems",
    subtitle: "A modular approach for fast experimentation across brands",
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1200&h=800&fit=crop&q=80",
    date: "2025-10-22",
    category: "Design",
    slug: "decoupling-design-systems",
  },
  {
    title: "Conquering SEO for SaaS",
    subtitle: "Technical SEO tactics we used to rank a platform above industry giants",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=1200&h=800&fit=crop&q=80",
    date: "2025-09-15",
    category: "Growth",
    slug: "conquering-seo-for-saas",
  },
  {
    title: "Next.js as a Commerce Layer",
    subtitle: "How ISR and API routes power fast, personalized storefronts",
    image: "https://images.unsplash.com/photo-1559526324-593bc073d938?w=1200&h=800&fit=crop&q=80",
    date: "2025-11-28",
    category: "Engineering",
    slug: "nextjs-as-commerce-layer",
  },
];

const sortOptions = [
  { label: "Newest First", value: "newest" },
  { label: "Oldest First", value: "oldest" },
  { label: "Title A → Z", value: "title-asc" },
  { label: "Title Z → A", value: "title-desc" },
];

export default function BlogPage() {
  const [sortKey, setSortKey] = useState("newest");

  const posts = useMemo(() => {
    const sorted = [...blogPosts];
    switch (sortKey) {
      case "oldest":
        sorted.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
        break;
      case "title-asc":
        sorted.sort((a, b) => a.title.localeCompare(b.title));
        break;
      case "title-desc":
        sorted.sort((a, b) => b.title.localeCompare(a.title));
        break;
      case "newest":
      default:
        sorted.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
        break;
    }
    return sorted;
  }, [sortKey]);

  return (
    <AuroraBackground>
      <main className="min-h-screen text-white relative overflow-hidden px-4 py-16">
      <div className="mx-auto max-w-6xl space-y-8">
        <header className="flex flex-col gap-3 text-center">
          <p className="text-xs uppercase tracking-[0.4em] text-blue-400">Insights</p>
          <h1 className="text-4xl font-semibold font-playfair md:text-5xl">Blog</h1>
          <p className="text-neutral-300 max-w-3xl mx-auto">
            Deep dives, case studies, and operational playbooks from the Alpha Digital
            team.
          </p>
        </header>

        <div className="flex items-center justify-end gap-3 text-sm text-neutral-300">
          <label htmlFor="sort" className="uppercase tracking-[0.3em] text-xs text-neutral-500">
            Sort
          </label>
          <select
            id="sort"
            value={sortKey}
            onChange={(event) => setSortKey(event.target.value)}
            className="rounded-full border border-white/20 bg-neutral-900 px-4 py-2 outline-none"
          >
            {sortOptions.map((sort) => (
              <option key={sort.value} value={sort.value}>
                {sort.label}
              </option>
            ))}
          </select>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {posts.map((post) => (
            <Link key={post.title} href={`/blog/${post.slug}`}>
              <article className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 transition hover:border-blue-400/50 cursor-pointer">
                <div className="relative h-48 w-full">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
                  <span className="absolute top-4 left-4 rounded-full border border-white/40 bg-black/40 px-4 py-1 text-xs uppercase tracking-[0.3em] text-white">
                    {post.category}
                  </span>
                </div>
                <div className="space-y-3 p-6">
                  <div className="flex items-center justify-between text-xs text-neutral-400">
                    <span>{new Date(post.date).toLocaleDateString()}</span>
                    <span>Read</span>
                  </div>
                  <h2 className="text-2xl font-semibold">{post.title}</h2>
                  <p className="text-sm text-neutral-300">{post.subtitle}</p>
                  <span className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-300 transition group-hover:text-white inline-block">
                    Continue Reading →
                  </span>
                </div>
              </article>
            </Link>
          ))}
        </div>
      </div>
      </main>
    </AuroraBackground>
  );
}

