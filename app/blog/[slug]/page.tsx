"use client";

import React, { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { Footer } from "@/components/footer";
import { motion, useScroll, useTransform } from "framer-motion";

// Blog post data with full content
const blogPosts: Record<
  string,
  {
    title: string;
    subtitle: string;
    image: string;
    imageCredit?: string;
    date: string;
    category: string;
    content: string[];
  }
> = {
  "ecommerce-experiences-that-convert": {
    title: "E-commerce Experiences That Convert",
    subtitle: "How smart UX and performance created a 150% boost in checkout completion",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&h=800&fit=crop&q=80",
    imageCredit: "Photo by Unsplash",
    date: "2025-11-05",
    category: "Case Studies",
    content: [
      "When we partnered with FashionHub to redesign their checkout flow, the goal was clear: reduce abandonment and increase conversions. The original checkout had a 68% abandonment rate, which was costing them significant revenue.",
      "Our approach focused on three key areas: reducing friction, building trust, and optimizing for mobile. We implemented a single-page checkout with progress indicators, added security badges and trust signals, and created a mobile-first design that worked seamlessly across all devices.",
      "The results exceeded expectations. Within three months, checkout completion increased by 150%, and the average order value rose by 23%. The mobile conversion rate improved by 89%, which was particularly important given that 65% of their traffic comes from mobile devices.",
      "Key technical improvements included lazy loading payment forms, implementing one-click checkout for returning customers, and optimizing image loading to reduce page weight by 40%. We also added real-time inventory validation to prevent cart abandonment due to out-of-stock items.",
      "The success of this project demonstrates that small UX improvements, when combined with performance optimization, can have a dramatic impact on business metrics. User experience isn't just about aesthetics—it's about removing barriers and creating seamless paths to conversion.",
    ],
  },
  "microinteractions-for-mobile-loyalty": {
    title: "Microinteractions for Mobile Loyalty",
    subtitle: "Small animations that drive adoption and retention in native apps",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1200&h=800&fit=crop&q=80",
    imageCredit: "Photo by Unsplash",
    date: "2025-12-10",
    category: "Mobile",
    content: [
      "Microinteractions are the small, functional animations that provide feedback and create delight in mobile applications. While they might seem like polish, these tiny details can significantly impact user engagement and retention.",
      "In our work with the FitnessTracker app, we implemented strategic microinteractions throughout the user journey. When users complete a workout, a satisfying animation confirms their achievement. When they log meals, subtle haptic feedback makes the action feel tangible. These moments of delight turn routine actions into rewarding experiences.",
      "The data tells a compelling story. Users who experienced our enhanced microinteractions showed a 34% increase in daily active usage and a 28% improvement in 30-day retention. The app's App Store rating improved from 3.8 to 4.6 stars, with many reviews specifically mentioning the 'smooth' and 'satisfying' feel of the app.",
      "We focused on three types of microinteractions: feedback (confirming user actions), guidance (helping users understand what to do next), and delight (creating moments of surprise and joy). Each interaction was designed to feel natural and purposeful, never gratuitous.",
      "The key is balance. Too many animations can feel overwhelming, while too few can make an app feel static and unresponsive. We used motion design principles to ensure every animation had a purpose and enhanced the user experience without adding cognitive load.",
    ],
  },
  "decoupling-design-systems": {
    title: "Decoupling Design Systems",
    subtitle: "A modular approach for fast experimentation across brands",
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1200&h=800&fit=crop&q=80",
    imageCredit: "Photo by Unsplash",
    date: "2025-10-22",
    category: "Design",
    content: [
      "Traditional design systems are monolithic—they're built for a single brand and tightly coupled to specific visual languages. But what happens when you need to support multiple brands, or when a brand needs to evolve rapidly?",
      "We developed a decoupled design system architecture that separates visual tokens from functional components. This allows us to maintain a single component library while supporting multiple brand identities. Each brand gets its own token file (colors, typography, spacing) while sharing the same underlying components.",
      "This approach has transformed how we work with multi-brand clients. When launching a new brand, we can create a complete design system in days rather than months. When rebranding, we update tokens without touching component code. The result is faster iteration, lower maintenance costs, and consistent quality across all brands.",
      "The system is built on three layers: the foundation layer (spacing, typography scales, component logic), the token layer (brand-specific visual properties), and the component layer (reusable UI elements). This separation of concerns makes the system both flexible and maintainable.",
      "We've seen teams reduce design-to-development time by 60% and cut design system maintenance overhead by 40%. The modular approach also makes it easier for new team members to contribute, as they can work within a single brand's tokens without needing to understand the entire system.",
    ],
  },
  "conquering-seo-for-saas": {
    title: "Conquering SEO for SaaS",
    subtitle: "Technical SEO tactics we used to rank a platform above industry giants",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=1200&h=800&fit=crop&q=80",
    imageCredit: "Photo by Unsplash",
    date: "2025-09-15",
    category: "Growth",
    content: [
      "SaaS SEO is uniquely challenging. Unlike e-commerce or content sites, SaaS platforms often have limited content, complex technical requirements, and intense competition from well-established players. But with the right strategy, it's possible to compete and win.",
      "For DataInsight Pro, we developed a comprehensive SEO strategy that combined technical optimization, content marketing, and strategic link building. We started by fixing critical technical issues: improving Core Web Vitals, implementing proper schema markup, and ensuring all pages were crawlable and indexable.",
      "Content was the next frontier. We created a content hub that addressed every stage of the buyer's journey, from top-of-funnel educational content to bottom-of-funnel comparison guides. Each piece was optimized for specific keywords while providing genuine value to readers.",
      "The results were remarkable. Within 12 months, organic traffic increased by 340%, and the platform ranked in the top 3 for 15 high-value keywords. Most impressively, we outranked industry leaders for several competitive terms, including 'SaaS analytics platform' and 'business intelligence dashboard'.",
      "The key was understanding that SaaS SEO requires patience and a long-term perspective. We focused on building authority through quality content, earning backlinks through partnerships and thought leadership, and continuously optimizing based on data. SEO for SaaS isn't a sprint—it's a marathon that pays dividends over time.",
    ],
  },
  "nextjs-as-commerce-layer": {
    title: "Next.js as a Commerce Layer",
    subtitle: "How ISR and API routes power fast, personalized storefronts",
    image: "https://images.unsplash.com/photo-1559526324-593bc073d938?w=1200&h=800&fit=crop&q=80",
    imageCredit: "Photo by Unsplash",
    date: "2025-11-28",
    category: "Engineering",
    content: [
      "Next.js has evolved from a React framework into a powerful platform for building modern e-commerce experiences. With features like Incremental Static Regeneration (ISR) and API routes, it's become our go-to choice for high-performance storefronts.",
      "We recently rebuilt the TechRetail India storefront using Next.js, and the performance improvements were dramatic. By leveraging ISR, we can update product pages every 60 seconds while maintaining the speed of static pages. This means customers always see current inventory and pricing without sacrificing load times.",
      "API routes handle everything from cart management to payment processing, all within the same application. This reduces complexity, improves security, and makes the entire system easier to maintain. We can deploy updates to both frontend and backend simultaneously, ensuring consistency across the platform.",
      "The personalized shopping experience is powered by middleware that runs at the edge, allowing us to customize content based on user location, preferences, and behavior—all before the page even loads. This edge computing approach reduces latency and creates a truly personalized experience.",
      "Performance metrics speak for themselves: average page load time decreased from 3.2 seconds to 0.8 seconds, conversion rate increased by 45%, and bounce rate dropped by 38%. The combination of static generation, edge computing, and smart caching creates an e-commerce experience that's both fast and dynamic.",
    ],
  },
};

function generateSlug(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = blogPosts[params.slug];
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  // Enhanced parallax transform for the hero image
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "60%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const blurAmount = useTransform(scrollYProgress, [0, 1], [4, 12]);
  const blurFilter = useTransform(blurAmount, (b) => `blur(${b}px)`);

  if (!post) {
    return (
      <main className="min-h-screen bg-black flex items-center justify-center px-4">
          <div className="text-center">
          <h1 className="text-4xl font-bold mb-4 text-white">Blog Post Not Found</h1>
            <p className="text-neutral-400 mb-8">The blog post you're looking for doesn't exist.</p>
            <Link
              href="/blog"
            className="inline-block px-6 py-3 rounded-lg bg-white text-black font-semibold hover:bg-neutral-200 transition-all"
            >
              Back to Blog
            </Link>
          </div>
        </main>
    );
  }

  return (
    <>
      <main className="relative min-h-screen bg-black">
        {/* Hero Image Section with Full Screen Parallax - Fixed Background */}
        <div 
          ref={heroRef}
          className="fixed top-0 left-0 w-full h-screen overflow-hidden z-0"
        >
          <motion.div
            style={{ y, scale }}
            className="absolute inset-0 w-full h-[120%]"
          >
            <motion.div
              className="absolute inset-0"
              style={{ filter: blurFilter }}
            >
              <Image
                src={post.image}
                alt={post.title}
                fill
                className="object-cover"
                priority
                sizes="100vw"
              />
            </motion.div>
          </motion.div>
          
          {/* Overlay gradient for better text readability */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/60" />
        </div>

        {/* Main Content - Scrolls over the image */}
        <article className="relative z-10 max-w-3xl mx-auto px-4 pt-32 pb-16">
          {/* Category Tag */}
          <div className="mb-6">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-black/40 backdrop-blur-md border border-white/20 rounded-full text-xs font-medium text-white/90">
              <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd" />
              </svg>
            {post.category}
          </span>
        </div>

          {/* Title */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white/95 mb-6 leading-tight drop-shadow-lg">
            {post.title}
          </h1>

          {/* Subtitle */}
          <p className="text-xl md:text-2xl text-white/85 mb-8 leading-relaxed drop-shadow-md">
            {post.subtitle}
          </p>

          {/* Article Content */}
          <div className="prose prose-lg max-w-none">
          {post.content.map((paragraph, index) => (
              <p 
                key={index} 
                className="text-lg text-white/80 leading-8 mb-6 drop-shadow-sm bg-black/20 backdrop-blur-sm p-4 rounded-lg"
              >
              {paragraph}
            </p>
          ))}
        </div>

          {/* Back to Blog Link */}
          <div className="mt-16 pt-8 border-t border-white/20">
          <Link
            href="/blog"
              className="inline-flex items-center gap-2 text-white/70 hover:text-white/90 transition-colors font-medium bg-black/30 backdrop-blur-sm px-4 py-2 rounded-lg"
          >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Back to Blog
          </Link>
        </div>
        </article>
      </main>
      <Footer />
    </>
  );
}

