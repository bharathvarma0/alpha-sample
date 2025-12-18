"use client";

import React from "react";
import { motion } from "framer-motion";
import { ServiceCard3D } from "@/components/ui/3d-service-card";
import { ScrollFadeReveal } from "@/components/ui/scroll-fade-reveal";
import { ScrollTextReveal } from "@/components/ui/scroll-text-reveal";
import { ScrollScaleTransform } from "@/components/ui/scroll-scale-transform";
import { InteractiveStat } from "@/components/ui/interactive-stats";
import { FloatingIcon3D } from "@/components/ui/3d-floating-icon";
import { Footer } from "@/components/footer";
import Link from "next/link";
import { AuroraBackground } from "@/components/ui/aurora-background";

export default function ServicesPage() {
  return (
    <AuroraBackground>
      <main className="min-h-screen relative overflow-hidden">
        {/* Hero Section */}
        <section className="relative min-h-screen flex items-center justify-center px-4 py-20 z-10">
        <div className="max-w-7xl mx-auto w-full">
          <ScrollFadeReveal direction="down" delay={0.1}>
            <div className="text-center mb-16">
              <ScrollTextReveal
                text="Our Services"
                className="text-5xl md:text-7xl font-bold text-white mb-6 font-playfair tracking-tight block"
              />
              <ScrollFadeReveal direction="up" delay={0.3}>
                <p className="text-xl md:text-2xl text-neutral-300 max-w-3xl mx-auto leading-relaxed font-poppins">
                  At Alpha Digital, we combine innovation, creativity, and technical expertise to deliver powerful digital solutions that help your business grow.
                </p>
              </ScrollFadeReveal>
            </div>
          </ScrollFadeReveal>

          {/* Floating Icons */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            <FloatingIcon3D speed={0.5} initialY={100} className="absolute top-20 left-10 text-blue-500/20 text-6xl">
              💻
            </FloatingIcon3D>
            <FloatingIcon3D speed={0.7} initialY={200} className="absolute top-40 right-20 text-purple-500/20 text-5xl">
              🚀
            </FloatingIcon3D>
            <FloatingIcon3D speed={0.6} initialY={150} className="absolute bottom-20 left-1/4 text-pink-500/20 text-4xl">
              ⚡
            </FloatingIcon3D>
          </div>
        </div>
      </section>

      {/* E-Commerce Section */}
      <section id="ecommerce" className="relative py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <ScrollFadeReveal direction="down" delay={0.1}>
            <div className="text-center mb-16">
              <ScrollTextReveal
                text="E-Commerce Website Development"
                className="text-4xl md:text-6xl font-bold text-white mb-4 font-playfair block"
              />
              <p className="text-neutral-400 text-lg max-w-2xl mx-auto font-poppins">
                Building and managing an e-commerce website can be overwhelming — but not when you work with us.
              </p>
            </div>
          </ScrollFadeReveal>

          <ScrollScaleTransform scaleFrom={0.95} scaleTo={1} threshold={0.3}>
            <div className="grid md:grid-cols-3 gap-8 mb-12">
              <ServiceCard3D
                title="Delivery Integration"
                description="Seamless integration with delivery partners to provide real-time tracking and efficient logistics management."
                gradient="from-green-500/20 to-emerald-500/20"
                delay={0.1}
                icon={<span className="text-5xl">📦</span>}
              />
              <ServiceCard3D
                title="Payment Gateway"
                description="Secure and smooth payment options with trusted gateway integrations for hassle-free transactions."
                gradient="from-blue-500/20 to-cyan-500/20"
                delay={0.2}
                icon={<span className="text-5xl">💳</span>}
              />
              <ServiceCard3D
                title="Advanced Security"
                description="Robust protection against cyber threats, ensuring your store and customer data always remain safe."
                gradient="from-red-500/20 to-orange-500/20"
                delay={0.3}
                icon={<span className="text-5xl">🔒</span>}
              />
            </div>
          </ScrollScaleTransform>

          <ScrollFadeReveal direction="up" delay={0.4}>
            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
              <h3 className="text-2xl font-bold text-white mb-6 font-playfair">Industries We Serve</h3>
              <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                {[
                  "Fashion & Apparel",
                  "Food & Groceries",
                  "Jewelry & Luxury",
                  "Home & Furniture",
                  "Electronics",
                  "Health & Wellness",
                  "B2B & Wholesale",
                  "Travel & Tourism",
                  "Education",
                  "Art & Collectibles",
                ].map((industry, index) => (
                  <motion.div
                    key={industry}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.05 }}
                    whileHover={{ scale: 1.1, y: -5 }}
                    className="p-4 rounded-lg bg-white/5 border border-white/10 text-center text-sm text-neutral-300 font-poppins cursor-pointer"
                  >
                    {industry}
                  </motion.div>
                ))}
              </div>
            </div>
          </ScrollFadeReveal>
        </div>
      </section>

      {/* Website Development Section */}
      <section id="website-development" className="relative py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <ScrollFadeReveal direction="down" delay={0.1}>
            <div className="text-center mb-16">
              <ScrollTextReveal
                text="Website Development"
                className="text-4xl md:text-6xl font-bold text-white mb-4 font-playfair block"
              />
              <p className="text-neutral-400 text-lg max-w-2xl mx-auto font-poppins">
                Your website is your digital identity — and we ensure it stands out.
              </p>
            </div>
          </ScrollFadeReveal>

          <ScrollScaleTransform scaleFrom={0.9} scaleTo={1} threshold={0.4}>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { title: "Corporate Websites", icon: "🏢", gradient: "from-blue-500/20 to-indigo-500/20" },
                { title: "Portfolio Websites", icon: "🎨", gradient: "from-purple-500/20 to-pink-500/20" },
                { title: "E-commerce Stores", icon: "🛒", gradient: "from-green-500/20 to-teal-500/20" },
                { title: "Custom Web Apps", icon: "⚙️", gradient: "from-orange-500/20 to-red-500/20" },
                { title: "Landing Pages", icon: "🚀", gradient: "from-cyan-500/20 to-blue-500/20" },
              ].map((item, index) => (
                <ServiceCard3D
                  key={item.title}
                  title={item.title}
                  description="Visually stunning, responsive, and user-friendly websites optimized for performance, speed, and user engagement."
                  gradient={item.gradient}
                  delay={index * 0.1}
                  icon={<span className="text-5xl">{item.icon}</span>}
                />
              ))}
            </div>
          </ScrollScaleTransform>
        </div>
      </section>

      {/* Mobile App Development Section */}
      <section id="app-development" className="relative py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <ScrollFadeReveal direction="down" delay={0.1}>
            <div className="text-center mb-16">
              <ScrollTextReveal
                text="Mobile App Design & Development"
                className="text-4xl md:text-6xl font-bold text-white mb-4 font-playfair block"
              />
              <p className="text-neutral-400 text-lg max-w-2xl mx-auto font-poppins">
                Expand your reach and connect with your customers through powerful mobile applications.
              </p>
            </div>
          </ScrollFadeReveal>

          <ScrollScaleTransform scaleFrom={0.95} scaleTo={1} threshold={0.3}>
            <div className="grid md:grid-cols-2 gap-8">
              <ServiceCard3D
                title="Intuitive UI/UX"
                description="Seamless user experience with intuitive interfaces that users love."
                features={["User-centered design", "Smooth interactions", "Accessibility focused"]}
                gradient="from-purple-500/20 to-pink-500/20"
                delay={0.1}
                icon={<span className="text-5xl">📱</span>}
              />
              <ServiceCard3D
                title="Cross-Platform"
                description="Hybrid solutions that run smoothly on both Android and iOS devices."
                features={["Single codebase", "Native performance", "Cost-effective"]}
                gradient="from-blue-500/20 to-cyan-500/20"
                delay={0.2}
                icon={<span className="text-5xl">🔄</span>}
              />
              <ServiceCard3D
                title="High Performance"
                description="Feature-rich functionalities with reliability and speed."
                features={["Optimized performance", "Fast loading", "Scalable architecture"]}
                gradient="from-green-500/20 to-emerald-500/20"
                delay={0.3}
                icon={<span className="text-5xl">⚡</span>}
              />
              <ServiceCard3D
                title="Reliability"
                description="Robust apps that work consistently across all devices and platforms."
                features={["Thorough testing", "Bug-free experience", "Regular updates"]}
                gradient="from-orange-500/20 to-red-500/20"
                delay={0.4}
                icon={<span className="text-5xl">🛡️</span>}
              />
            </div>
          </ScrollScaleTransform>
        </div>
      </section>

      {/* Social Media Section */}
      <section id="social-media" className="relative py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <ScrollFadeReveal direction="down" delay={0.1}>
            <div className="text-center mb-16">
              <ScrollTextReveal
                text="Social Platform Account Handling"
                className="text-4xl md:text-6xl font-bold text-white mb-4 font-playfair block"
              />
              <p className="text-neutral-400 text-lg max-w-2xl mx-auto font-poppins">
                Your brand deserves to be heard — and we make it happen.
              </p>
            </div>
          </ScrollFadeReveal>

          <ScrollScaleTransform scaleFrom={0.9} scaleTo={1} threshold={0.4}>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { title: "Content Creation", desc: "Engaging content tailored to your brand", icon: "✍️" },
                { title: "Scheduling", desc: "Strategic posting for maximum reach", icon: "📅" },
                { title: "Community Management", desc: "Active engagement with your audience", icon: "👥" },
                { title: "Analytics & Strategy", desc: "Data-driven campaign optimization", icon: "📊" },
              ].map((item, index) => (
                <ServiceCard3D
                  key={item.title}
                  title={item.title}
                  description={item.desc}
                  gradient="from-pink-500/20 to-rose-500/20"
                  delay={index * 0.1}
                  icon={<span className="text-5xl">{item.icon}</span>}
                />
              ))}
            </div>
          </ScrollScaleTransform>
        </div>
      </section>

      {/* Content Curation Section */}
      <section id="content-curation" className="relative py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <ScrollFadeReveal direction="down" delay={0.1}>
            <div className="text-center mb-16">
              <ScrollTextReveal
                text="Content Curation"
                className="text-4xl md:text-6xl font-bold text-white mb-4 font-playfair block"
              />
              <p className="text-neutral-400 text-lg max-w-2xl mx-auto font-poppins">
                Content that speaks. Content that engages.
              </p>
            </div>
          </ScrollFadeReveal>

          <ScrollScaleTransform scaleFrom={0.95} scaleTo={1} threshold={0.3}>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                "Blogs & Articles",
                "Social Media Posts",
                "Video & Visual Content",
                "Industry Insights",
              ].map((content, index) => (
                <ServiceCard3D
                  key={content}
                  title={content}
                  description="High-quality curated content tailored to your brand's voice."
                  gradient="from-indigo-500/20 to-purple-500/20"
                  delay={index * 0.1}
                  icon={<span className="text-5xl">📝</span>}
                />
              ))}
            </div>
          </ScrollScaleTransform>
        </div>
      </section>

      {/* UI/UX Design Section */}
      <section id="ui-ux-design" className="relative py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <ScrollFadeReveal direction="down" delay={0.1}>
            <div className="text-center mb-16">
              <ScrollTextReveal
                text="UI/UX Designing"
                className="text-4xl md:text-6xl font-bold text-white mb-4 font-playfair block"
              />
              <p className="text-neutral-400 text-lg max-w-2xl mx-auto font-poppins">
                Give your users an experience they'll remember.
              </p>
            </div>
          </ScrollFadeReveal>

          <ScrollScaleTransform scaleFrom={0.9} scaleTo={1} threshold={0.4}>
            <div className="grid md:grid-cols-2 gap-8">
              {[
                { title: "Wireframing & Prototyping", icon: "🎨" },
                { title: "Web & Mobile UI Design", icon: "💻" },
                { title: "Interaction Design", icon: "✨" },
                { title: "Usability Testing", icon: "🔍" },
              ].map((item, index) => (
                <ServiceCard3D
                  key={item.title}
                  title={item.title}
                  description="Intuitive, visually appealing, and user-centric designs that enhance interaction and drive engagement."
                  gradient="from-cyan-500/20 to-blue-500/20"
                  delay={index * 0.1}
                  icon={<span className="text-5xl">{item.icon}</span>}
                />
              ))}
            </div>
          </ScrollScaleTransform>
        </div>
      </section>

      {/* SEO Solutions Section */}
      <section id="seo" className="relative py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <ScrollFadeReveal direction="down" delay={0.1}>
            <div className="text-center mb-16">
              <ScrollTextReveal
                text="SEO Solutions"
                className="text-4xl md:text-6xl font-bold text-white mb-4 font-playfair block"
              />
              <p className="text-neutral-400 text-lg max-w-2xl mx-auto font-poppins">
                Boost your rankings. Increase your visibility. Grow your business.
              </p>
            </div>
          </ScrollFadeReveal>

          <ScrollScaleTransform scaleFrom={0.95} scaleTo={1} threshold={0.3}>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { title: "Keyword Research", desc: "Strategic keyword identification and analysis" },
                { title: "On-Page Optimization", desc: "Content and technical SEO improvements" },
                { title: "Off-Page Optimization", desc: "Link building and authority enhancement" },
                { title: "Technical SEO", desc: "Site structure and performance optimization" },
                { title: "Performance Tracking", desc: "Analytics and reporting for growth" },
              ].map((item, index) => (
                <ServiceCard3D
                  key={item.title}
                  title={item.title}
                  description={item.desc}
                  gradient="from-yellow-500/20 to-orange-500/20"
                  delay={index * 0.1}
                  icon={<span className="text-5xl">🔍</span>}
                />
              ))}
            </div>
          </ScrollScaleTransform>
        </div>
      </section>

      {/* Why Choose Us Stats Section */}
      <section className="relative py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <ScrollFadeReveal direction="down" delay={0.1}>
            <div className="text-center mb-16">
              <ScrollTextReveal
                text="Why Choose Alpha Digital?"
                className="text-4xl md:text-6xl font-bold text-white mb-4 font-playfair block"
              />
            </div>
          </ScrollFadeReveal>

          <ScrollScaleTransform scaleFrom={0.9} scaleTo={1} threshold={0.4}>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
              <InteractiveStat
                value="20,000+"
                label="Hours of Maintenance"
                delay={0.1}
              />
              <InteractiveStat
                value="90,000+"
                label="Lines of Code"
                delay={0.2}
              />
              <InteractiveStat
                value="28+"
                label="Websites Crafted"
                delay={0.3}
              />
              <InteractiveStat
                value="100%"
                label="Client Satisfaction"
                delay={0.4}
              />
            </div>
          </ScrollScaleTransform>

          <ScrollFadeReveal direction="up" delay={0.5}>
            <div className="text-center">
              <p className="text-xl text-neutral-300 mb-8 font-poppins">
                We help you automate your business and succeed with confidence.
              </p>
            </div>
          </ScrollFadeReveal>
        </div>
      </section>

      {/* Contact Section */}
      <section className="relative py-24 px-4">
        <div className="max-w-4xl mx-auto">
          <ScrollFadeReveal direction="down" delay={0.1}>
            <div className="text-center mb-16">
              <ScrollTextReveal
                text="Connect With Us"
                className="text-4xl md:text-6xl font-bold text-white mb-4 font-playfair block"
              />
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
                    className="text-blue-400 hover:text-blue-300 transition-colors font-poppins"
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
                    className="text-blue-400 hover:text-blue-300 transition-colors font-poppins"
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

                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="p-4 rounded-lg bg-white/5 border border-white/10"
                >
                  <p className="text-neutral-400 mb-2 font-poppins">Working Hours</p>
                  <p className="text-white font-poppins">Monday–Friday: 09:00 AM – 06:00 PM</p>
                </motion.div>

                <div className="flex justify-center gap-4 pt-4">
                  {["LinkedIn", "Instagram", "WhatsApp"].map((social) => (
                    <motion.button
                      key={social}
                      whileHover={{ scale: 1.1, y: -5 }}
                      whileTap={{ scale: 0.95 }}
                      className="px-6 py-3 rounded-lg bg-gradient-to-r from-blue-500 to-purple-500 text-white font-semibold font-poppins"
                    >
                      {social}
                    </motion.button>
                  ))}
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

