"use client";

import { AnimatedTestimonials } from "../ui/animated-testimonials";
import { ScrollBlurInView } from "../ui/scroll-blur-reveal";
import { ScrollFadeReveal } from "../ui/scroll-fade-reveal";
import { ScrollTextReveal } from "../ui/scroll-text-reveal";

export function TestimonialsSection() {
  return (
    <section className="relative py-24 bg-black overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <ScrollFadeReveal direction="down" delay={0.1}>
            <ScrollTextReveal
              text="What Our Clients Say"
              className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 font-playfair tracking-tight block"
            />
          </ScrollFadeReveal>
          <ScrollFadeReveal direction="up" delay={0.2}>
            <p className="text-neutral-400 text-lg max-w-2xl mx-auto font-poppins">
              Don't just take our word for it - hear from businesses that have transformed their digital presence with us
            </p>
          </ScrollFadeReveal>
        </div>
        <ScrollBlurInView blurAmount={15} delay={0.3}>
          <AnimatedTestimonials testimonials={testimonials} autoplay={true} />
        </ScrollBlurInView>
      </div>
    </section>
  );
}

const testimonials = [
  {
    quote:
      "Alpha Digital transformed our outdated website into a modern, high-converting platform. Our online sales increased by 150% within the first three months. Their team's expertise in web development and UX design is unmatched.",
    name: "Alex Johnson",
    designation: "CEO at Sample Retail Co.",
    src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&q=80",
  },
  {
    quote:
      "We needed a mobile app that could handle our complex inventory management. Alpha Digital delivered beyond our expectations. The app is intuitive, fast, and our team productivity has improved significantly. Their full-stack development skills are exceptional.",
    name: "Jordan Smith",
    designation: "Operations Director at Sample Logistics",
    src: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop&q=80",
  },
  {
    quote:
      "The e-commerce platform they built for us is outstanding. Payment gateway integration was seamless, and the delivery management system has streamlined our operations. We went live in just 25 days as promised. Highly professional team!",
    name: "Taylor Lee",
    designation: "Founder at Sample Fashion",
    src: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&q=80",
  },
  {
    quote:
      "Their UI/UX design team created a stunning interface that our customers love. The conversion rate improved dramatically, and we've received countless compliments on the design. Alpha Digital truly understands user experience and business goals.",
    name: "Morgan Davis",
    designation: "Product Manager at Sample FinTech",
    src: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop&q=80",
  },
  {
    quote:
      "The DevOps support and cloud infrastructure they set up has been rock solid. Our website handles traffic spikes effortlessly, and the 24/7 support means we never have to worry. Alpha Digital is our trusted technology partner.",
    name: "Casey Brown",
    designation: "CTO at Sample Education Group",
    src: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop&q=80",
  },
  {
    quote:
      "Affordable pricing with premium quality - that's what we got from Alpha Digital. The No Cost EMI option made it easy for our startup to get a professional website. Their team was patient, responsive, and delivered exactly what we needed.",
    name: "Riley Green",
    designation: "Co-founder at Sample Health Co.",
    src: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop&q=80",
  },
];

