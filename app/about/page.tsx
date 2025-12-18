"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ScrollFadeReveal } from "@/components/ui/scroll-fade-reveal";
import { ScrollTextReveal } from "@/components/ui/scroll-text-reveal";
import { ScrollScaleTransform } from "@/components/ui/scroll-scale-transform";
import { InteractiveStat } from "@/components/ui/interactive-stats";
import { Footer } from "@/components/footer";
import { AuroraBackground } from "@/components/ui/aurora-background";

const teamMembers = [
  {
    name: "Alex Johnson",
    role: "Founder",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=500&fit=crop&q=80",
    bio: "Visionary leader with over 10 years of experience in digital transformation and business strategy.",
  },
  {
    name: "Jordan Smith",
    role: "CTO",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=500&fit=crop&q=80",
    bio: "Full-stack architect specializing in scalable web applications and cloud infrastructure.",
  },
  {
    name: "Taylor Lee",
    role: "Head of Design",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=500&fit=crop&q=80",
    bio: "Creative director with expertise in UI/UX design and brand identity development.",
  },
  {
    name: "Morgan Davis",
    role: "Lead Developer",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=500&fit=crop&q=80",
    bio: "Expert in mobile app development and cross-platform solutions.",
  },
];

const values = [
  {
    title: "Innovation",
    description: "We stay ahead of the curve by embracing cutting-edge technologies and creative solutions.",
    icon: "💡",
  },
  {
    title: "Excellence",
    description: "We deliver nothing but the best, ensuring every project meets the highest quality standards.",
    icon: "⭐",
  },
  {
    title: "Integrity",
    description: "We build trust through transparency, honesty, and ethical business practices.",
    icon: "🤝",
  },
  {
    title: "Client-Centric",
    description: "Your success is our success. We prioritize your goals and work as an extension of your team.",
    icon: "🎯",
  },
];

export default function AboutPage() {
  return (
    <AuroraBackground>
      <main className="min-h-screen relative overflow-hidden">
        {/* Hero Section */}
        <section className="relative min-h-screen flex items-center justify-center px-4 py-20 z-10">
        <div className="max-w-7xl mx-auto w-full">
          <ScrollFadeReveal direction="down" delay={0.1}>
            <div className="text-center mb-16">
              <ScrollTextReveal
                text="About Us"
                className="text-5xl md:text-7xl font-bold text-white mb-6 font-playfair tracking-tight block"
              />
              <ScrollFadeReveal direction="up" delay={0.3}>
                <p className="text-xl md:text-2xl text-neutral-300 max-w-3xl mx-auto leading-relaxed font-poppins">
                  We're a team of passionate creators, developers, and strategists dedicated to transforming your digital vision into reality.
                </p>
              </ScrollFadeReveal>
            </div>
          </ScrollFadeReveal>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="relative py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <ScrollFadeReveal direction="down" delay={0.1}>
            <div className="text-center mb-16">
              <ScrollTextReveal
                text="Our Story"
                className="text-4xl md:text-6xl font-bold text-white mb-4 font-playfair block"
              />
            </div>
          </ScrollFadeReveal>

          <ScrollScaleTransform scaleFrom={0.95} scaleTo={1} threshold={0.3}>
            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 md:p-12 border border-white/10">
              <div className="grid md:grid-cols-2 gap-12 items-center">
                <div>
                  <ScrollFadeReveal direction="right" delay={0.2}>
                    <h3 className="text-2xl font-bold text-white mb-6 font-playfair">Who We Are</h3>
                    <p className="text-neutral-300 text-lg leading-relaxed mb-4 font-poppins">
                      Alpha Digital was founded with a simple mission: to help businesses thrive in the digital age. We started as a small team of passionate developers and designers who believed that every business, regardless of size, deserves access to world-class digital solutions.
                    </p>
                    <p className="text-neutral-300 text-lg leading-relaxed mb-4 font-poppins">
                      Today, we've grown into a full-service digital agency, but our core values remain unchanged. We're still that same passionate team, now with the experience and expertise to tackle projects of any scale.
                    </p>
                  </ScrollFadeReveal>
                </div>
                <div>
                  <ScrollFadeReveal direction="left" delay={0.3}>
                    <div className="space-y-6">
                      <div className="p-6 rounded-lg bg-white/5 border border-white/10">
                        <h4 className="text-xl font-bold text-white mb-2 font-playfair">Our Mission</h4>
                        <p className="text-neutral-300 font-poppins">
                          To empower businesses with innovative digital solutions that drive growth, enhance user experiences, and create lasting value.
                        </p>
                      </div>
                      <div className="p-6 rounded-lg bg-white/5 border border-white/10">
                        <h4 className="text-xl font-bold text-white mb-2 font-playfair">Our Vision</h4>
                        <p className="text-neutral-300 font-poppins">
                          To be the leading digital solutions provider, recognized for excellence, innovation, and unwavering commitment to client success.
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

      {/* Stats Section */}
      <section className="relative py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <ScrollFadeReveal direction="down" delay={0.1}>
            <div className="text-center mb-16">
              <ScrollTextReveal
                text="Our Impact"
                className="text-4xl md:text-6xl font-bold text-white mb-4 font-playfair block"
              />
            </div>
          </ScrollFadeReveal>

          <ScrollScaleTransform scaleFrom={0.9} scaleTo={1} threshold={0.4}>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <InteractiveStat value="20,000+" label="Hours of Maintenance" delay={0.1} />
              <InteractiveStat value="90,000+" label="Lines of Code" delay={0.2} />
              <InteractiveStat value="28+" label="Websites Crafted" delay={0.3} />
              <InteractiveStat value="100%" label="Client Satisfaction" delay={0.4} />
            </div>
          </ScrollScaleTransform>
        </div>
      </section>

      {/* Team Section */}
      <section id="team" className="relative py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <ScrollFadeReveal direction="down" delay={0.1}>
            <div className="text-center mb-16">
              <ScrollTextReveal
                text="Our Team"
                className="text-4xl md:text-6xl font-bold text-white mb-4 font-playfair block"
              />
              <p className="text-neutral-400 text-lg max-w-2xl mx-auto font-poppins">
                Meet the talented individuals who make it all happen
              </p>
            </div>
          </ScrollFadeReveal>

          <ScrollScaleTransform scaleFrom={0.95} scaleTo={1} threshold={0.3}>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {teamMembers.map((member, index) => (
                <motion.div
                  key={member.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -10 }}
                  className="group"
                >
                  <div className="bg-white/5 backdrop-blur-sm rounded-2xl overflow-hidden border border-white/10 hover:border-white/30 transition-all">
                    <div className="relative h-80 overflow-hidden">
                      <Image
                        src={member.image}
                        alt={member.name}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                    </div>
                    <div className="p-6">
                      <h3 className="text-xl font-bold text-white mb-1 font-playfair">{member.name}</h3>
                      <p className="text-blue-400 text-sm mb-3 font-poppins">{member.role}</p>
                      <p className="text-neutral-400 text-sm font-poppins">{member.bio}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </ScrollScaleTransform>
        </div>
      </section>

      {/* Values Section */}
      <section id="values" className="relative py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <ScrollFadeReveal direction="down" delay={0.1}>
            <div className="text-center mb-16">
              <ScrollTextReveal
                text="Our Values"
                className="text-4xl md:text-6xl font-bold text-white mb-4 font-playfair block"
              />
              <p className="text-neutral-400 text-lg max-w-2xl mx-auto font-poppins">
                The principles that guide everything we do
              </p>
            </div>
          </ScrollFadeReveal>

          <ScrollScaleTransform scaleFrom={0.95} scaleTo={1} threshold={0.3}>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {values.map((value, index) => (
                <ScrollFadeReveal key={value.title} direction="up" delay={0.1 + index * 0.1}>
                  <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10 hover:border-white/30 transition-all h-full">
                    <div className="text-5xl mb-4">{value.icon}</div>
                    <h3 className="text-xl font-bold text-white mb-3 font-playfair">{value.title}</h3>
                    <p className="text-neutral-300 font-poppins">{value.description}</p>
                  </div>
                </ScrollFadeReveal>
              ))}
            </div>
          </ScrollScaleTransform>
        </div>
      </section>

      {/* Approach Section */}
      <section className="relative py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <ScrollFadeReveal direction="down" delay={0.1}>
            <div className="text-center mb-16">
              <ScrollTextReveal
                text="Our Approach"
                className="text-4xl md:text-6xl font-bold text-white mb-4 font-playfair block"
              />
            </div>
          </ScrollFadeReveal>

          <ScrollScaleTransform scaleFrom={0.95} scaleTo={1} threshold={0.3}>
            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 md:p-12 border border-white/10">
              <div className="grid md:grid-cols-3 gap-8">
                <div>
                  <div className="text-4xl mb-4">🔍</div>
                  <h3 className="text-xl font-bold text-white mb-3 font-playfair">Discovery</h3>
                  <p className="text-neutral-300 font-poppins">
                    We start by understanding your business, goals, and challenges to create a tailored strategy.
                  </p>
                </div>
                <div>
                  <div className="text-4xl mb-4">🎨</div>
                  <h3 className="text-xl font-bold text-white mb-3 font-playfair">Design & Development</h3>
                  <p className="text-neutral-300 font-poppins">
                    We bring your vision to life with beautiful designs and robust, scalable solutions.
                  </p>
                </div>
                <div>
                  <div className="text-4xl mb-4">🚀</div>
                  <h3 className="text-xl font-bold text-white mb-3 font-playfair">Launch & Support</h3>
                  <p className="text-neutral-300 font-poppins">
                    We ensure smooth launches and provide ongoing support to keep your digital presence thriving.
                  </p>
                </div>
              </div>
            </div>
          </ScrollScaleTransform>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-24 px-4">
        <div className="max-w-4xl mx-auto">
          <ScrollFadeReveal direction="down" delay={0.1}>
            <div className="text-center bg-white/5 backdrop-blur-sm rounded-2xl p-12 border border-white/10">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 font-playfair">
                Ready to Work With Us?
              </h2>
              <p className="text-neutral-300 text-lg mb-8 font-poppins">
                Let's discuss how we can help bring your digital vision to life
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  href="/contact"
                  className="px-8 py-4 rounded-lg bg-gradient-to-r from-blue-500 to-purple-500 text-white font-semibold hover:from-blue-600 hover:to-purple-600 transition-all font-poppins"
                >
                  Get in Touch
                </Link>
                <Link
                  href="/portfolio"
                  className="px-8 py-4 rounded-lg border-2 border-white/30 text-white font-semibold hover:bg-white/10 transition-all font-poppins"
                >
                  View Our Work
                </Link>
              </div>
            </div>
          </ScrollFadeReveal>
        </div>
      </section>

        <Footer />
      </main>
    </AuroraBackground>
  );
}

