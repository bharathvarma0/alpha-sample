"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ScrollFadeReveal, ScrollFadeRevealContainer } from "@/components/ui/scroll-fade-reveal";
import { ScrollTextReveal } from "@/components/ui/scroll-text-reveal";
import { ScrollScaleTransform } from "@/components/ui/scroll-scale-transform";
import { TestimonialsSection } from "@/components/shared/testimonials-section";
import { Footer } from "@/components/footer";
import { HoverEffect } from "@/components/ui/card-hover-effect";
import { services } from "@/components/home/services-section";
import { MacbookScroll } from "@/components/ui/macbook-scroll";
import { AuroraBackground } from "@/components/ui/aurora-background";

// Project data
const projects = [
  {
    id: "ecommerce-platform",
    title: "E-Commerce Platform",
    category: "E-commerce",
    summary: "Complete e-commerce solution with payment gateway integration and delivery management",
    thumbnail: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=600&fit=crop&q=80",
    link: "/portfolio/ecommerce-platform",
  },
  {
    id: "mobile-banking",
    title: "Mobile Banking App",
    category: "Mobile App",
    summary: "Secure mobile banking application for iOS and Android with biometric authentication",
    thumbnail: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=800&h=600&fit=crop&q=80",
    link: "/portfolio/mobile-banking",
  },
  {
    id: "healthcare-dashboard",
    title: "Healthcare Dashboard",
    category: "Web App",
    summary: "Comprehensive healthcare management system with patient records and appointment scheduling",
    thumbnail: "https://images.pexels.com/photos/40568/medical-appointment-doctor-healthcare-40568.jpeg",
    link: "/portfolio/healthcare-dashboard",
  },
  {
    id: "saas-analytics",
    title: "SaaS Analytics Platform",
    category: "Web App",
    summary: "Advanced analytics dashboard for SaaS businesses with real-time data visualization",
    thumbnail: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop&q=80",
    link: "/portfolio/saas-analytics",
  },
  {
    id: "real-estate",
    title: "Real Estate Portal",
    category: "Web App",
    summary: "Modern real estate platform with property listings, virtual tours, and agent management",
    thumbnail: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&h=600&fit=crop&q=80",
    link: "/portfolio/real-estate",
  },
  {
    id: "food-delivery",
    title: "Food Delivery App",
    category: "Mobile App",
    summary: "On-demand food delivery app with real-time tracking and multiple payment options",
    thumbnail: "https://images.pexels.com/photos/1542252/pexels-photo-1542252.jpeg",
    link: "/portfolio/food-delivery",
  },
  {
    id: "fitness-tracking",
    title: "Fitness Tracking Platform",
    category: "Mobile App",
    summary: "Comprehensive fitness app with workout plans, progress tracking, and social features",
    thumbnail: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=600&fit=crop&q=80",
    link: "/portfolio/fitness-tracking",
  },
  {
    id: "education-lms",
    title: "Education LMS",
    category: "Web App",
    summary: "Learning management system with course creation, student tracking, and assessments",
    thumbnail: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=800&h=600&fit=crop&q=80",
    link: "/portfolio/education-lms",
  },
  {
    id: "fintech-dashboard",
    title: "Fintech Dashboard",
    category: "Web App",
    summary: "Financial dashboard with transaction management, analytics, and reporting tools",
    thumbnail: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop&q=80",
    link: "/portfolio/fintech-dashboard",
  },
  {
    id: "social-media",
    title: "Social Media Platform",
    category: "Web App",
    summary: "Social networking platform with content sharing, messaging, and community features",
    thumbnail: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800&h=600&fit=crop&q=80",
    link: "/portfolio/social-media",
  },
];

const categories = ["All", "E-commerce", "Mobile App", "Web App"];

export default function PortfolioPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredProjects =
    selectedCategory === "All"
      ? projects
      : projects.filter((project) => project.category === selectedCategory);

  return (
    <AuroraBackground>
      <main className="min-h-screen relative overflow-hidden">
        {/* Hero / Intro Section with Macbook Scroll */}
        <section className="relative w-full overflow-hidden z-10">
        <MacbookScroll
          title={
            <span>
              Our <span className="text-blue-400">Portfolio</span> of Digital Excellence
            </span>
          }
          badge={
            <div className="px-4 py-2 rounded-full bg-gradient-to-r from-blue-500/20 to-purple-500/20 border border-blue-500/30 text-blue-400 text-sm font-semibold font-poppins">
              Featured Projects
            </div>
          }
          src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1920&h=1080&fit=crop&q=80"
          showGradient={true}
        />
      </section>

      {/* Intro Text Section */}
      <section className="relative px-4 py-20">
        <div className="max-w-7xl mx-auto w-full">
          <ScrollFadeReveal direction="down" delay={0.1}>
            <div className="text-center">
              <ScrollFadeReveal direction="up" delay={0.2}>
                <p className="text-xl md:text-2xl text-neutral-300 max-w-3xl mx-auto leading-relaxed font-poppins mb-4">
                  Transforming ideas into powerful digital solutions
                </p>
                <p className="text-lg text-neutral-400 max-w-2xl mx-auto font-poppins">
                  Explore our collection of successful projects across web development, mobile apps, e-commerce, and more. Each project represents our commitment to excellence, innovation, and client success.
                </p>
              </ScrollFadeReveal>
            </div>
          </ScrollFadeReveal>
        </div>
      </section>

      {/* Quick Snapshot of Services */}
      <section className="relative py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <ScrollFadeReveal direction="down" delay={0.1}>
            <div className="text-center mb-12">
              <ScrollTextReveal
                text="What We Build"
                className="text-3xl md:text-5xl font-bold text-white mb-4 font-playfair block"
              />
              <p className="text-neutral-400 text-lg max-w-2xl mx-auto font-poppins">
                Comprehensive digital solutions across multiple domains
              </p>
            </div>
          </ScrollFadeReveal>

          <ScrollScaleTransform scaleFrom={0.95} scaleTo={1} threshold={0.3}>
            <div className="max-w-7xl mx-auto px-8">
              <HoverEffect items={services.slice(0, 6)} />
            </div>
          </ScrollScaleTransform>

          <ScrollFadeReveal direction="up" delay={0.4}>
            <div className="text-center mt-12">
              <Link
                href="/services"
                className="inline-block px-6 py-3 rounded-lg bg-gradient-to-r from-blue-500 to-purple-500 text-white font-semibold hover:from-blue-600 hover:to-purple-600 transition-all transform hover:scale-105 font-poppins"
              >
                View All Services →
              </Link>
            </div>
          </ScrollFadeReveal>
        </div>
      </section>

      {/* Featured Projects / Case Studies */}
      <section className="relative py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <ScrollFadeReveal direction="down" delay={0.1}>
            <div className="text-center mb-16">
              <ScrollTextReveal
                text="Featured Projects"
                className="text-4xl md:text-6xl font-bold text-white mb-4 font-playfair block"
              />
              <p className="text-neutral-400 text-lg max-w-2xl mx-auto font-poppins">
                Discover our successful projects and case studies
              </p>
            </div>
          </ScrollFadeReveal>

          {/* Category Filter */}
          <ScrollFadeReveal direction="up" delay={0.2}>
            <div className="flex flex-wrap justify-center gap-4 mb-12">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-6 py-2 rounded-lg font-semibold transition-all font-poppins ${
                    selectedCategory === category
                      ? "bg-gradient-to-r from-blue-500 to-purple-500 text-white"
                      : "bg-white/5 text-neutral-300 hover:bg-white/10 border border-white/10"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </ScrollFadeReveal>

          {/* Project Grid */}
          <ScrollScaleTransform scaleFrom={0.95} scaleTo={1} threshold={0.3}>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProjects.map((project, index) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -10 }}
                  className="group"
                >
                  <Link href={project.link}>
                    <div className="bg-white/5 backdrop-blur-sm rounded-2xl overflow-hidden border border-white/10 hover:border-white/30 transition-all h-full flex flex-col">
                      <div className="relative h-64 overflow-hidden">
                        <Image
                          src={project.thumbnail}
                          alt={project.title}
                          fill
                          className="object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                        <div className="absolute top-4 right-4">
                          <span className="px-3 py-1 rounded-full bg-white/20 backdrop-blur-sm text-white text-xs font-semibold font-poppins">
                            {project.category}
                          </span>
                        </div>
                      </div>
                      <div className="p-6 flex-1 flex flex-col">
                        <h3 className="text-xl font-bold text-white mb-2 font-playfair group-hover:text-blue-400 transition-colors">
                          {project.title}
                        </h3>
                        <p className="text-neutral-400 text-sm mb-4 font-poppins flex-1">
                          {project.summary}
                        </p>
                        <span className="text-blue-400 text-sm font-semibold font-poppins group-hover:translate-x-2 transition-transform inline-block">
                          View Case Study →
                        </span>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </ScrollScaleTransform>
        </div>
      </section>

      {/* Testimonials Section */}
      <TestimonialsSection />

      {/* About / Agency Info Section */}
      <section className="relative py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <ScrollFadeReveal direction="down" delay={0.1}>
            <div className="text-center mb-16">
              <ScrollTextReveal
                text="About Alpha Digital"
                className="text-4xl md:text-6xl font-bold text-white mb-4 font-playfair block"
              />
            </div>
          </ScrollFadeReveal>

          <ScrollScaleTransform scaleFrom={0.95} scaleTo={1} threshold={0.3}>
            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 md:p-12 border border-white/10">
              <div className="grid md:grid-cols-2 gap-12 items-center">
                <div>
                  <ScrollFadeReveal direction="right" delay={0.2}>
                    <h3 className="text-2xl font-bold text-white mb-6 font-playfair">
                      Who We Are
                    </h3>
                    <p className="text-neutral-300 text-lg leading-relaxed mb-4 font-poppins">
                      Alpha Digital is a full-service digital agency specializing in web development, mobile app creation, UI/UX design, and comprehensive digital solutions. We combine technical expertise with creative innovation to deliver products that drive business growth.
                    </p>
                    <p className="text-neutral-300 text-lg leading-relaxed mb-6 font-poppins">
                      With a team of experienced developers, designers, and strategists, we've helped numerous businesses transform their digital presence and achieve their goals.
                    </p>
                    <Link
                      href="/about"
                      className="inline-block px-6 py-3 rounded-lg bg-gradient-to-r from-blue-500 to-purple-500 text-white font-semibold hover:from-blue-600 hover:to-purple-600 transition-all font-poppins"
                    >
                      Learn More About Us →
                    </Link>
                  </ScrollFadeReveal>
                </div>
                <div>
                  <ScrollFadeReveal direction="left" delay={0.3}>
                    <div className="space-y-6">
                      <div className="p-6 rounded-lg bg-white/5 border border-white/10">
                        <h4 className="text-xl font-bold text-white mb-2 font-playfair">Our Vision</h4>
                        <p className="text-neutral-300 font-poppins">
                          To be the leading digital solutions provider, empowering businesses to thrive in the digital age through innovative technology and exceptional design.
                        </p>
                      </div>
                      <div className="p-6 rounded-lg bg-white/5 border border-white/10">
                        <h4 className="text-xl font-bold text-white mb-2 font-playfair">Our Approach</h4>
                        <p className="text-neutral-300 font-poppins">
                          We believe in collaborative partnerships, transparent communication, and delivering solutions that exceed expectations while staying within budget and timeline.
                        </p>
                      </div>
                      <div className="p-6 rounded-lg bg-white/5 border border-white/10">
                        <h4 className="text-xl font-bold text-white mb-2 font-playfair">Our Strengths</h4>
                        <p className="text-neutral-300 font-poppins">
                          Technical excellence, creative innovation, 24/7 support, and a proven track record of successful project deliveries across various industries.
                        </p>
                      </div>
                    </div>
                  </ScrollFadeReveal>
                </div>
              </div>
            </div>
          </ScrollScaleTransform>
        </div>
      </section>

      {/* Contact / CTA Section */}
      <section className="relative py-24 px-4">
        <div className="max-w-4xl mx-auto">
          <ScrollFadeReveal direction="down" delay={0.1}>
            <div className="text-center mb-16">
              <ScrollTextReveal
                text="Ready to Start Your Project?"
                className="text-4xl md:text-6xl font-bold text-white mb-4 font-playfair block"
              />
              <p className="text-neutral-400 text-lg max-w-2xl mx-auto font-poppins">
                Let's discuss how we can help bring your vision to life
              </p>
            </div>
          </ScrollFadeReveal>

          <ScrollScaleTransform scaleFrom={0.95} scaleTo={1} threshold={0.3}>
            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 md:p-12 border border-white/10">
              <div className="space-y-6 text-center">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="p-4 rounded-lg bg-white/5 border border-white/10"
                >
                  <p className="text-neutral-400 mb-2 font-poppins">Email</p>
                  <a
                    href="mailto:hello@example.com"
                    className="text-blue-400 hover:text-blue-300 transition-colors font-poppins text-lg"
                  >
                    hello@example.com
                  </a>
                </motion.div>

                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="p-4 rounded-lg bg-white/5 border border-white/10"
                >
                  <p className="text-neutral-400 mb-2 font-poppins">Phone</p>
                  <a
                    href="tel:+15551234567"
                    className="text-blue-400 hover:text-blue-300 transition-colors font-poppins text-lg"
                  >
                    (+1) 555-123-4567
                  </a>
                </motion.div>

                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="p-4 rounded-lg bg-white/5 border border-white/10"
                >
                  <p className="text-neutral-400 mb-2 font-poppins">Location</p>
                  <p className="text-white font-poppins">123 Sample Street, Sample City, Country</p>
                </motion.div>

                <div className="flex flex-wrap justify-center gap-4 pt-4">
                  {[
                    { name: "LinkedIn", href: "#" },
                    { name: "Instagram", href: "#" },
                    { name: "WhatsApp", href: "#" },
                  ].map((social) => (
                    <motion.a
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.1, y: -5 }}
                      whileTap={{ scale: 0.95 }}
                      className="px-6 py-3 rounded-lg bg-gradient-to-r from-blue-500 to-purple-500 text-white font-semibold font-poppins"
                    >
                      {social.name}
                    </motion.a>
                  ))}
                </div>

                <div className="pt-6">
                  <Link
                    href="/contact"
                    className="inline-block px-8 py-4 rounded-lg bg-white text-black font-semibold hover:bg-neutral-200 transition-colors font-poppins text-lg"
                  >
                    Get a Free Consultation
                  </Link>
                </div>
              </div>
            </div>
          </ScrollScaleTransform>
        </div>
      </section>

        <Footer />
      </main>
    </AuroraBackground>
  );
}

