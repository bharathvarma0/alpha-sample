"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ScrollFadeReveal } from "@/components/ui/scroll-fade-reveal";
import { ScrollTextReveal } from "@/components/ui/scroll-text-reveal";
import { ScrollScaleTransform } from "@/components/ui/scroll-scale-transform";
import { Footer } from "@/components/footer";
import { AuroraBackground } from "@/components/ui/aurora-background";

// Case study data - in a real app, this would come from a CMS or database
const caseStudies: Record<
  string,
  {
    title: string;
    client: string;
    industry: string;
    projectType: string;
    challenge: string;
    solution: string[];
    services: string[];
    outcome: {
      metrics: string[];
      feedback?: string;
    };
    technologies: string[];
    images: string[];
    thumbnail: string;
  }
> = {
  "ecommerce-platform": {
    title: "E-Commerce Platform",
    client: "FashionHub",
    industry: "Fashion & Retail",
    projectType: "E-Commerce Development",
    challenge:
      "FashionHub needed a modern, scalable e-commerce platform to replace their outdated system. They required seamless payment gateway integration, real-time inventory management, and a delivery tracking system to compete with major online retailers.",
    solution: [
      "Developed a custom e-commerce platform with React and Node.js",
      "Integrated multiple payment gateways (Razorpay, Stripe) for flexible payment options",
      "Built real-time inventory management system with automated stock updates",
      "Implemented delivery partner integration with live tracking capabilities",
      "Created an intuitive admin dashboard for order and inventory management",
      "Optimized for mobile responsiveness and fast loading times",
    ],
    services: ["E-Commerce Development", "Payment Gateway Integration", "Delivery Management", "UI/UX Design"],
    outcome: {
      metrics: [
        "150% increase in online sales within first 3 months",
        "40% reduction in cart abandonment rate",
        "99.9% uptime with robust hosting infrastructure",
        "25 days from project start to launch",
      ],
      feedback:
        "Alpha Digital transformed our outdated website into a modern, high-converting platform. Our online sales increased by 150% within the first three months. Their team's expertise in web development and UX design is unmatched. - Taylor Lee, Founder at FashionHub",
    },
    technologies: ["React", "Node.js", "MongoDB", "Razorpay", "Stripe", "AWS", "Express.js"],
    images: [
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1200&h=800&fit=crop&q=80",
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1200&h=800&fit=crop&q=80",
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1200&h=800&fit=crop&q=80",
    ],
    thumbnail: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1200&h=800&fit=crop&q=80",
  },
  "mobile-banking": {
    title: "Mobile Banking App",
    client: "SecureBank",
    industry: "Financial Services",
    projectType: "Mobile App Development",
    challenge:
      "SecureBank needed a secure, user-friendly mobile banking application that could handle complex transactions, support biometric authentication, and provide a seamless experience across iOS and Android platforms while maintaining the highest security standards.",
    solution: [
      "Developed native iOS and Android apps with React Native for cross-platform efficiency",
      "Implemented biometric authentication (Face ID, Touch ID, Fingerprint)",
      "Built secure transaction processing with end-to-end encryption",
      "Created intuitive UI/UX design for easy navigation and transaction management",
      "Integrated real-time notifications for transactions and account updates",
      "Developed comprehensive admin panel for account management",
    ],
    services: ["Mobile App Development", "UI/UX Design", "Security Implementation", "Cross-Platform Development"],
    outcome: {
      metrics: [
        "50,000+ app downloads within first month",
        "4.8/5 average user rating on app stores",
        "Zero security breaches since launch",
        "60% increase in mobile transactions",
      ],
      feedback:
        "The mobile banking app developed by Alpha Digital exceeded our expectations. The security implementation is top-notch, and our customers love the intuitive interface. Mobile transactions have increased significantly. - Jordan Smith, Operations Director",
    },
    technologies: ["React Native", "Node.js", "PostgreSQL", "Firebase", "AWS", "Biometric SDK"],
    images: [
      "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=1200&h=800&fit=crop&q=80",
      "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=1200&h=800&fit=crop&q=80",
      "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=1200&h=800&fit=crop&q=80",
    ],
    thumbnail: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=1200&h=800&fit=crop&q=80",
  },
  "healthcare-dashboard": {
    title: "Healthcare Dashboard",
    client: "MedCare Systems",
    industry: "Healthcare",
    projectType: "Web Application",
    challenge:
      "MedCare Systems required a comprehensive healthcare management system to digitize patient records, manage appointments, track medical history, and streamline communication between doctors, patients, and administrative staff.",
    solution: [
      "Built a secure, HIPAA-compliant healthcare management platform",
      "Developed patient record management system with secure data storage",
      "Created appointment scheduling system with automated reminders",
      "Implemented real-time communication features between doctors and patients",
      "Built analytics dashboard for healthcare metrics and reporting",
      "Designed intuitive UI for both medical professionals and patients",
    ],
    services: ["Web Development", "Database Design", "UI/UX Design", "Security & Compliance"],
    outcome: {
      metrics: [
        "70% reduction in administrative workload",
        "90% patient satisfaction rate",
        "50% faster appointment scheduling",
        "100% HIPAA compliance achieved",
      ],
      feedback:
        "The healthcare dashboard has revolutionized how we manage patient care. The system is intuitive, secure, and has significantly reduced our administrative burden. Our staff and patients love it. - Dr. Alex Johnson, Medical Director",
    },
    technologies: ["React", "Node.js", "PostgreSQL", "AWS", "HIPAA Compliance Tools", "WebRTC"],
    images: [
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=1200&h=800&fit=crop&q=80",
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=1200&h=800&fit=crop&q=80",
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=1200&h=800&fit=crop&q=80",
    ],
    thumbnail: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=1200&h=800&fit=crop&q=80",
  },
  "saas-analytics": {
    title: "SaaS Analytics Platform",
    client: "DataInsight Pro",
    industry: "SaaS / Technology",
    projectType: "Web Application",
    challenge:
      "DataInsight Pro needed an advanced analytics dashboard to help SaaS businesses track key metrics, visualize data in real-time, and generate comprehensive reports. The platform needed to handle large datasets and provide actionable insights.",
    solution: [
      "Developed a scalable analytics platform with real-time data processing",
      "Built interactive data visualization dashboards with custom charts and graphs",
      "Implemented automated report generation and scheduling",
      "Created user-friendly interface for non-technical users",
      "Integrated with popular SaaS tools and APIs",
      "Developed advanced filtering and segmentation capabilities",
    ],
    services: ["Web Development", "Data Visualization", "API Integration", "UI/UX Design"],
    outcome: {
      metrics: [
        "200+ SaaS businesses using the platform",
        "80% reduction in time spent on reporting",
        "Real-time data processing with <1 second latency",
        "95% user satisfaction rate",
      ],
      feedback:
        "The analytics platform has transformed how our clients understand their business metrics. The real-time visualization and automated reporting features are game-changers. - Casey Brown, CTO at DataInsight Pro",
    },
    technologies: ["React", "Node.js", "MongoDB", "D3.js", "Chart.js", "AWS", "Redis"],
    images: [
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&h=800&fit=crop&q=80",
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&h=800&fit=crop&q=80",
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&h=800&fit=crop&q=80",
    ],
    thumbnail: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&h=800&fit=crop&q=80",
  },
};

export default function CaseStudyPage({ params }: { params: { slug: string } }) {
  const caseStudy = caseStudies[params.slug];

  if (!caseStudy) {
    return (
      <AuroraBackground>
        <main className="min-h-screen relative overflow-hidden flex items-center justify-center px-4">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-white mb-4 font-playfair">Project Not Found</h1>
            <p className="text-neutral-400 mb-8 font-poppins">The project you're looking for doesn't exist.</p>
            <Link
              href="/portfolio"
              className="inline-block px-6 py-3 rounded-lg bg-gradient-to-r from-blue-500 to-purple-500 text-white font-semibold hover:from-blue-600 hover:to-purple-600 transition-all font-poppins"
            >
              Back to Portfolio
            </Link>
          </div>
        </main>
      </AuroraBackground>
    );
  }

  return (
    <AuroraBackground>
      <main className="min-h-screen relative overflow-hidden">

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-4">
        <div className="max-w-7xl mx-auto">
          <ScrollFadeReveal direction="down" delay={0.1}>
            <Link
              href="/portfolio"
              className="inline-flex items-center text-blue-400 hover:text-blue-300 mb-8 font-poppins transition-colors"
            >
              ← Back to Portfolio
            </Link>
            <div className="mb-8">
              <span className="px-4 py-2 rounded-full bg-blue-500/20 text-blue-400 text-sm font-semibold font-poppins">
                {caseStudy.projectType}
              </span>
            </div>
            <ScrollTextReveal
              text={caseStudy.title}
              className="text-4xl md:text-6xl font-bold text-white mb-6 font-playfair block"
            />
            <div className="grid md:grid-cols-3 gap-6 mb-12">
              <div>
                <p className="text-neutral-400 text-sm mb-1 font-poppins">Client</p>
                <p className="text-white text-lg font-semibold font-poppins">{caseStudy.client}</p>
              </div>
              <div>
                <p className="text-neutral-400 text-sm mb-1 font-poppins">Industry</p>
                <p className="text-white text-lg font-semibold font-poppins">{caseStudy.industry}</p>
              </div>
              <div>
                <p className="text-neutral-400 text-sm mb-1 font-poppins">Project Type</p>
                <p className="text-white text-lg font-semibold font-poppins">{caseStudy.projectType}</p>
              </div>
            </div>
          </ScrollFadeReveal>
        </div>
      </section>

      {/* Hero Image */}
      <section className="relative px-4 mb-20">
        <div className="max-w-7xl mx-auto">
          <ScrollScaleTransform scaleFrom={0.95} scaleTo={1} threshold={0.3}>
            <div className="relative h-[400px] md:h-[600px] rounded-2xl overflow-hidden">
              <Image
                src={caseStudy.thumbnail}
                alt={caseStudy.title}
                fill
                className="object-cover"
                priority
              />
            </div>
          </ScrollScaleTransform>
        </div>
      </section>

      {/* Client Brief / Challenge */}
      <section className="relative py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <ScrollFadeReveal direction="down" delay={0.1}>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 font-playfair">The Challenge</h2>
            <p className="text-neutral-300 text-lg leading-relaxed font-poppins">{caseStudy.challenge}</p>
          </ScrollFadeReveal>
        </div>
      </section>

      {/* What We Did */}
      <section className="relative py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <ScrollFadeReveal direction="down" delay={0.1}>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-8 font-playfair text-center">
              What We Did
            </h2>
          </ScrollFadeReveal>
          <div className="grid md:grid-cols-2 gap-6">
            {caseStudy.solution.map((item, index) => (
              <ScrollFadeReveal key={index} direction="up" delay={0.1 + index * 0.1}>
                <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10">
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center text-white font-bold font-poppins">
                      {index + 1}
                    </div>
                    <p className="text-neutral-300 font-poppins">{item}</p>
                  </div>
                </div>
              </ScrollFadeReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Services Used */}
      <section className="relative py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <ScrollFadeReveal direction="down" delay={0.1}>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 font-playfair">Services Used</h2>
            <div className="flex flex-wrap gap-3">
              {caseStudy.services.map((service, index) => (
                <motion.span
                  key={service}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                  className="px-4 py-2 rounded-lg bg-gradient-to-r from-blue-500/20 to-purple-500/20 border border-blue-500/30 text-white font-poppins"
                >
                  {service}
                </motion.span>
              ))}
            </div>
          </ScrollFadeReveal>
        </div>
      </section>

      {/* Visuals */}
      <section className="relative py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <ScrollFadeReveal direction="down" delay={0.1}>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-8 font-playfair text-center">
              Project Visuals
            </h2>
          </ScrollFadeReveal>
          <div className="grid md:grid-cols-3 gap-6">
            {caseStudy.images.map((image, index) => (
              <ScrollScaleTransform key={index} scaleFrom={0.9} scaleTo={1} threshold={0.3}>
                <div className="relative h-64 rounded-xl overflow-hidden">
                  <Image src={image} alt={`${caseStudy.title} - Screenshot ${index + 1}`} fill className="object-cover" />
                </div>
              </ScrollScaleTransform>
            ))}
          </div>
        </div>
      </section>

      {/* Outcome / Results */}
      <section className="relative py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <ScrollFadeReveal direction="down" delay={0.1}>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-8 font-playfair text-center">
              Results & Impact
            </h2>
          </ScrollFadeReveal>
          <div className="grid md:grid-cols-2 gap-6 mb-12">
            {caseStudy.outcome.metrics.map((metric, index) => (
              <ScrollFadeReveal key={index} direction="up" delay={0.1 + index * 0.1}>
                <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10">
                  <p className="text-white text-lg font-poppins">{metric}</p>
                </div>
              </ScrollFadeReveal>
            ))}
          </div>
          {caseStudy.outcome.feedback && (
            <ScrollFadeReveal direction="up" delay={0.5}>
              <div className="bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-xl p-8 border border-blue-500/30">
                <p className="text-white text-lg italic leading-relaxed font-poppins">
                  "{caseStudy.outcome.feedback}"
                </p>
              </div>
            </ScrollFadeReveal>
          )}
        </div>
      </section>

      {/* Technologies / Tools */}
      <section className="relative py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <ScrollFadeReveal direction="down" delay={0.1}>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 font-playfair">Technologies & Tools</h2>
            <div className="flex flex-wrap gap-3">
              {caseStudy.technologies.map((tech, index) => (
                <motion.span
                  key={tech}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.05 }}
                  className="px-4 py-2 rounded-lg bg-white/10 border border-white/20 text-white font-poppins"
                >
                  {tech}
                </motion.span>
              ))}
            </div>
          </ScrollFadeReveal>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-24 px-4">
        <div className="max-w-4xl mx-auto">
          <ScrollFadeReveal direction="down" delay={0.1}>
            <div className="text-center bg-white/5 backdrop-blur-sm rounded-2xl p-12 border border-white/10">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 font-playfair">
                Ready to Build Something Similar?
              </h2>
              <p className="text-neutral-300 text-lg mb-8 font-poppins">
                Let's discuss your project and see how we can help bring your vision to life
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  href="/contact"
                  className="px-8 py-4 rounded-lg bg-gradient-to-r from-blue-500 to-purple-500 text-white font-semibold hover:from-blue-600 hover:to-purple-600 transition-all font-poppins"
                >
                  Get a Free Estimate
                </Link>
                <Link
                  href="/portfolio"
                  className="px-8 py-4 rounded-lg border-2 border-white/30 text-white font-semibold hover:bg-white/10 transition-all font-poppins"
                >
                  View More Projects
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

