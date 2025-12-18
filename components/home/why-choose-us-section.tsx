"use client";

import React from "react";
import Image from "next/image";
import { StickyScroll } from "../ui/sticky-scroll-reveal";
import { InteractiveGridBackground } from "../ui/interactive-grid-background";
import { ScrollScaleTransform } from "../ui/scroll-scale-transform";
import { ScrollFadeReveal } from "../ui/scroll-fade-reveal";
import { ScrollTextReveal } from "../ui/scroll-text-reveal";
import { ScrollWaveBackground } from "../ui/scroll-wave-background";
import { ScrollMorphingBlob } from "../ui/scroll-wave-background";
import { ScrollParallaxScale } from "../ui/scroll-scale-transform";

export function WhyChooseUsSection() {
  return (
    <section className="relative py-24 bg-black overflow-hidden">
      <InteractiveGridBackground
        className="pointer-events-none"
        gridColor="rgba(59, 130, 246, 0.15)"
        lineColor="rgba(59, 130, 246, 0.4)"
        flowColor="rgba(59, 130, 246, 0.7)"
      />
      <div className="relative z-10 max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <ScrollFadeReveal direction="down" delay={0.1}>
            <ScrollTextReveal
              text="Why Choose Us?"
              className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 font-playfair tracking-tight block"
            />
          </ScrollFadeReveal>
        </div>
        <ScrollScaleTransform scaleFrom={0.9} scaleTo={1} threshold={0.3}>
          <div className="w-full py-4">
            <StickyScroll content={whyChooseUsContent} />
          </div>
        </ScrollScaleTransform>
      </div>
    </section>
  );
}

const whyChooseUsContent = [
  {
    title: "Expertise",
    description:
      "At Alpha Digital, our website designers are professionals with years of experience in the field. They are experts in translating your ideas into a captivating online presence. Our team stays updated with the latest design trends and technologies to deliver cutting-edge solutions.",
    content: (
      <div className="flex h-full w-full items-center justify-center rounded-md overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=600&fit=crop&q=80"
          alt="Expertise"
          width={800}
          height={600}
          className="h-full w-full object-cover"
        />
      </div>
    ),
  },
  {
    title: "Custom Solutions",
    description:
      "We believe in tailoring our services to meet your specific needs. Your website will be unique and designed to reflect your brand identity. Every project is approached with fresh eyes and innovative thinking to create solutions that stand out in the digital landscape.",
    content: (
      <div className="flex h-full w-full items-center justify-center rounded-md overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=600&fit=crop&q=80"
          alt="Custom Solutions"
          width={800}
          height={600}
          className="h-full w-full object-cover"
        />
      </div>
    ),
  },
  {
    title: "Affordability",
    description:
      "We offer competitive pricing, making top-notch web design accessible to all businesses, regardless of their size. Quality doesn't have to break the bank. Our transparent pricing ensures you know exactly what you're paying for, with no hidden costs.",
    content: (
      <div className="flex h-full w-full items-center justify-center rounded-md overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&h=600&fit=crop&q=80"
          alt="Affordability"
          width={800}
          height={600}
          className="h-full w-full object-cover"
        />
      </div>
    ),
  },
];

export function EcommerceSection() {
  return (
    <section className="relative py-24 bg-black overflow-hidden">
      <ScrollWaveBackground
        waveColor="rgba(139, 92, 246, 0.2)"
        waveCount={3}
        speed={0.3}
        amplitude={60}
      />
      <div className="relative z-10 max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <ScrollFadeReveal direction="down" delay={0.1}>
            <ScrollTextReveal
              text="Build your shop"
              className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 font-playfair tracking-tight block"
            />
          </ScrollFadeReveal>
          <ScrollFadeReveal direction="up" delay={0.2}>
            <p className="text-2xl md:text-3xl font-semibold text-white mb-2 font-poppins">
              Ultimate eCommerce Solution for you⚡
            </p>
            <p className="text-neutral-400 text-lg max-w-3xl mx-auto font-poppins">
              Unlock the potential of your e-commerce venture with our exceptional user interface, offering seamless navigation, and the unique advantage of unlimited product uploads. Elevate your online store today with Alpha Digital!
            </p>
          </ScrollFadeReveal>
        </div>
        <ScrollScaleTransform scaleFrom={0.95} scaleTo={1} threshold={0.4}>
          <div className="w-full py-4">
            <StickyScroll content={ecommerceContent} />
          </div>
        </ScrollScaleTransform>
      </div>
    </section>
  );
}

const ecommerceContent = [
  {
    title: "Awesome User-Interface",
    description:
      "Experience a beautifully designed, intuitive interface that makes managing your online store effortless. Our user-friendly dashboard allows you to navigate through your products, orders, and analytics with ease. The modern design ensures your customers enjoy a seamless shopping experience.",
    content: (
      <div className="flex h-full w-full items-center justify-center rounded-md overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop&q=80"
          alt="Awesome User-Interface"
          width={800}
          height={600}
          className="h-full w-full object-cover"
        />
      </div>
    ),
  },
  {
    title: "Delivery Integration",
    description:
      "Seamlessly integrate with leading delivery partners to offer your customers multiple shipping options. Track orders in real-time, manage inventory efficiently, and provide customers with accurate delivery estimates. Streamline your logistics and enhance customer satisfaction.",
    content: (
      <div className="flex h-full w-full items-center justify-center rounded-md overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop&q=80"
          alt="Delivery Integration"
          width={800}
          height={600}
          className="h-full w-full object-cover"
        />
      </div>
    ),
  },
];

export function BudgetSection() {
  return (
    <section className="relative py-24 bg-black overflow-hidden">
      <ScrollMorphingBlob
        color="rgba(236, 72, 153, 0.15)"
        blobCount={4}
        speed={0.5}
      />
      <div className="relative z-10 max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <ScrollFadeReveal direction="down" delay={0.1}>
            <ScrollTextReveal
              text="Worried About Budget? 💸"
              className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 font-playfair tracking-tight block"
            />
          </ScrollFadeReveal>
          <ScrollFadeReveal direction="up" delay={0.2}>
            <p className="text-neutral-400 text-lg max-w-3xl mx-auto font-poppins">
              We offer E-commerce website development with No Cost EMI options of up to 24 months, and we guarantee delivery of your E-commerce website within just 25 days.
            </p>
          </ScrollFadeReveal>
        </div>
        <ScrollParallaxScale speed={0.3}>
          <div className="w-full py-4">
            <StickyScroll content={budgetContent} />
          </div>
        </ScrollParallaxScale>
      </div>
    </section>
  );
}

const budgetContent = [
  {
    title: "Monthly Installments upto 24 Months",
    description:
      "Flexible payment options that fit your budget. Spread the cost of your e-commerce website over 24 months with our convenient EMI plans. No need to pay everything upfront - invest in your business growth with manageable monthly payments.",
    content: (
      <div className="flex h-full w-full items-center justify-center rounded-md overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=600&fit=crop&q=80"
          alt="Monthly Installments"
          width={800}
          height={600}
          className="h-full w-full object-cover"
        />
      </div>
    ),
  },
  {
    title: "Zero Interest Rate",
    description:
      "Enjoy zero interest on your EMI payments. We believe in supporting your business growth without adding financial burden. Our no-cost EMI option means you pay exactly what you would pay upfront, just spread over convenient monthly installments.",
    content: (
      <div className="flex h-full w-full items-center justify-center rounded-md overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop&q=80"
          alt="Zero Interest Rate"
          width={800}
          height={600}
          className="h-full w-full object-cover"
        />
      </div>
    ),
  },
  {
    title: "E-commerce Website Live in 25 Days",
    description:
      "Fast-track your online presence with our guaranteed 25-day delivery. We understand that time is money, and we're committed to getting your e-commerce website up and running quickly without compromising on quality. Your business can start selling online in less than a month.",
    content: (
      <div className="flex h-full w-full items-center justify-center rounded-md overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop&q=80"
          alt="25 Days Delivery"
          width={800}
          height={600}
          className="h-full w-full object-cover"
        />
      </div>
    ),
  },
  {
    title: "Dedicated Support",
    description:
      "Get dedicated support throughout your journey. Our team is always available to help you with any questions, technical issues, or guidance you need. From setup to launch and beyond, we're here to ensure your e-commerce success.",
    content: (
      <div className="flex h-full w-full items-center justify-center rounded-md overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=600&fit=crop&q=80"
          alt="Dedicated Support"
          width={800}
          height={600}
          className="h-full w-full object-cover"
        />
      </div>
    ),
  },
];

