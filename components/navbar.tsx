"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { HoveredLink, Menu, MenuItem, ProductItem } from "./ui/navbar-menu";
import { cn } from "@/lib/utils";
import { useGetQuote } from "./GetQuoteContext";

export function Navbar({ className }: { className?: string }) {
  const [active, setActive] = useState<string | null>(null);
  const [visible, setVisible] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { scrollY } = useScroll();
  const [lastScrollY, setLastScrollY] = useState(0);
  const { openForm } = useGetQuote();

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = lastScrollY;
    setLastScrollY(latest);

    if (latest > previous && latest > 150) {
      // Scrolling down
      setVisible(false);
    } else if (latest < previous) {
      // Scrolling up
      setVisible(true);
    }

    // Always show navbar at the top
    if (latest < 10) {
      setVisible(true);
    }
  });

  return (
    <>
    <motion.div
      initial={{ y: -100, opacity: 0 }}
      animate={{
        y: visible ? 0 : -100,
        opacity: visible ? 1 : 0,
      }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
      className={cn("fixed top-4 inset-x-0 max-w-7xl mx-auto z-50 px-4", className)}
    >
      <div className="flex items-center justify-between gap-4">
        <Link href="/" className="text-white font-bold text-xl font-playfair flex-shrink-0">
          Alpha Digital
        </Link>
          
          {/* Desktop Menu - Hidden on mobile */}
          <div className="hidden md:flex flex-1 justify-center">
          <Menu setActive={setActive}>
            <HoveredLink href="/" className="text-white hover:text-white/80">
              Home
            </HoveredLink>
            <MenuItem setActive={setActive} active={active} item="Services">
              <div className="flex flex-col space-y-4 text-sm">
                <HoveredLink href="/services" className="font-semibold text-blue-400">All Services</HoveredLink>
                <div className="border-t border-white/10 my-2"></div>
                <HoveredLink href="/services#ecommerce">E-commerce Development</HoveredLink>
                <HoveredLink href="/services#website-development">Website Development</HoveredLink>
                <HoveredLink href="/services#app-development">App Development</HoveredLink>
                <HoveredLink href="/services#ui-ux-design">UI/UX Design</HoveredLink>
                <HoveredLink href="/services#social-media">Social Media Management</HoveredLink>
                <HoveredLink href="/services#content-curation">Content Curation</HoveredLink>
                <HoveredLink href="/services#seo">SEO Solutions</HoveredLink>
              </div>
            </MenuItem>
            <MenuItem setActive={setActive} active={active} item="Portfolio">
              <div className="flex flex-col space-y-4 text-sm">
                <HoveredLink href="/portfolio" className="font-semibold text-blue-400">
                  View All Projects
                </HoveredLink>
                <div className="border-t border-white/10 my-2"></div>
                <div className="text-sm grid grid-cols-2 gap-4">
                  <ProductItem
                    title="E-Commerce Platform"
                    href="/portfolio/ecommerce-platform"
                    src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&h=300&fit=crop&q=80"
                    description="Complete e-commerce solution with payment gateway integration"
                  />
                  <ProductItem
                    title="Mobile Banking App"
                    href="/portfolio/mobile-banking"
                    src="https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=400&h=300&fit=crop&q=80"
                    description="Secure mobile banking application for iOS and Android"
                  />
                  <ProductItem
                    title="Healthcare Dashboard"
                    href="/portfolio/healthcare-dashboard"
                      src="https://images.pexels.com/photos/40568/medical-appointment-doctor-healthcare-40568.jpeg"
                    description="Comprehensive healthcare management system"
                  />
                  <ProductItem
                    title="SaaS Analytics Platform"
                    href="/portfolio/saas-analytics"
                    src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=300&fit=crop&q=80"
                    description="Advanced analytics dashboard for SaaS businesses"
                  />
                </div>
              </div>
            </MenuItem>
            <MenuItem setActive={setActive} active={active} item="About">
              <div className="flex flex-col space-y-4 text-sm">
                <HoveredLink href="/about">About Us</HoveredLink>
                <HoveredLink href="/about#team">Our Team</HoveredLink>
                <HoveredLink href="/about#values">Our Values</HoveredLink>
                <HoveredLink href="/about#careers">Careers</HoveredLink>
              </div>
            </MenuItem>
            <MenuItem setActive={setActive} active={active} item="Blog">
              <div className="flex flex-col space-y-4 text-sm">
                <HoveredLink href="/blog">All Posts</HoveredLink>
                <HoveredLink href="/blog/web-development">Web Development</HoveredLink>
                <HoveredLink href="/blog/mobile-apps">Mobile Apps</HoveredLink>
                <HoveredLink href="/blog/ui-ux">UI/UX Design</HoveredLink>
                <HoveredLink href="/blog/tech-tips">Tech Tips</HoveredLink>
              </div>
            </MenuItem>
            <HoveredLink href="/contact" className="text-white hover:text-white/80">
              Contact
            </HoveredLink>
          </Menu>
        </div>

          {/* Desktop CTA Button - Hidden on mobile */}
          <button
            onClick={openForm}
            className="hidden md:inline-block bg-white text-black px-6 py-2 rounded-lg font-semibold hover:bg-neutral-200 transition-colors text-sm flex-shrink-0"
          >
            Get a Quote
          </button>

          {/* Mobile Hamburger Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-white p-2 rounded-lg hover:bg-white/10 transition-colors"
            aria-label="Toggle menu"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {mobileMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>
      </motion.div>

      {/* Mobile Menu */}
      <motion.div
        initial={false}
        animate={{
          height: mobileMenuOpen ? "auto" : 0,
          opacity: mobileMenuOpen ? 1 : 0,
        }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className="fixed top-24 left-4 right-4 md:hidden z-40 bg-black/95 backdrop-blur-md rounded-2xl border border-white/20 shadow-xl overflow-hidden"
        style={{
          maxHeight: mobileMenuOpen ? "calc(100vh - 120px)" : 0,
        }}
      >
        <div className="px-6 py-6 space-y-4 overflow-y-auto max-h-[calc(100vh-120px)] hide-scrollbar">
          <Link
            href="/"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-white hover:text-white/80 transition-colors py-2"
          >
            Home
          </Link>
          
          <div className="space-y-2">
            <Link
              href="/services"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-white hover:text-white/80 transition-colors py-2 font-semibold"
            >
              Services
            </Link>
            <div className="pl-4 space-y-2 border-l border-white/20">
              <Link
                href="/services#ecommerce"
                onClick={() => setMobileMenuOpen(false)}
                className="block text-neutral-300 hover:text-white transition-colors text-sm py-1"
              >
                E-commerce Development
              </Link>
              <Link
                href="/services#website-development"
                onClick={() => setMobileMenuOpen(false)}
                className="block text-neutral-300 hover:text-white transition-colors text-sm py-1"
              >
                Website Development
              </Link>
              <Link
                href="/services#app-development"
                onClick={() => setMobileMenuOpen(false)}
                className="block text-neutral-300 hover:text-white transition-colors text-sm py-1"
              >
                App Development
              </Link>
              <Link
                href="/services#ui-ux-design"
                onClick={() => setMobileMenuOpen(false)}
                className="block text-neutral-300 hover:text-white transition-colors text-sm py-1"
              >
                UI/UX Design
              </Link>
              <Link
                href="/services#social-media"
                onClick={() => setMobileMenuOpen(false)}
                className="block text-neutral-300 hover:text-white transition-colors text-sm py-1"
              >
                Social Media Management
              </Link>
              <Link
                href="/services#content-curation"
                onClick={() => setMobileMenuOpen(false)}
                className="block text-neutral-300 hover:text-white transition-colors text-sm py-1"
              >
                Content Curation
              </Link>
              <Link
                href="/services#seo"
                onClick={() => setMobileMenuOpen(false)}
                className="block text-neutral-300 hover:text-white transition-colors text-sm py-1"
              >
                SEO Solutions
              </Link>
            </div>
          </div>

          <div className="space-y-2">
            <Link
              href="/portfolio"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-white hover:text-white/80 transition-colors py-2 font-semibold"
            >
              Portfolio
            </Link>
          </div>

          <div className="space-y-2">
            <Link
              href="/about"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-white hover:text-white/80 transition-colors py-2 font-semibold"
            >
              About
            </Link>
            <div className="pl-4 space-y-2 border-l border-white/20">
              <Link
                href="/about#team"
                onClick={() => setMobileMenuOpen(false)}
                className="block text-neutral-300 hover:text-white transition-colors text-sm py-1"
              >
                Our Team
              </Link>
              <Link
                href="/about#values"
                onClick={() => setMobileMenuOpen(false)}
                className="block text-neutral-300 hover:text-white transition-colors text-sm py-1"
              >
                Our Values
              </Link>
              <Link
                href="/about#careers"
                onClick={() => setMobileMenuOpen(false)}
                className="block text-neutral-300 hover:text-white transition-colors text-sm py-1"
              >
                Careers
              </Link>
            </div>
          </div>

          <div className="space-y-2">
            <Link
              href="/blog"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-white hover:text-white/80 transition-colors py-2 font-semibold"
            >
              Blog
            </Link>
          </div>

          <Link
            href="/contact"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-white hover:text-white/80 transition-colors py-2"
          >
            Contact
          </Link>

          <button
            onClick={() => {
              setMobileMenuOpen(false);
              openForm();
            }}
            className="block w-full text-center bg-white text-black px-6 py-2 rounded-lg font-semibold hover:bg-neutral-200 transition-colors text-sm mt-4"
          >
            Get a Quote
          </button>
      </div>
    </motion.div>
    </>
  );
}

