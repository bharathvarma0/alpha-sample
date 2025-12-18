"use client";

import React from "react";
import { HeroParallax } from "../ui/hero-parallax";

export function HeroSection() {
  return <HeroParallax products={portfolioItems} />;
}

export const portfolioItems = [
  {
    title: "E-Commerce Platform",
    link: "/portfolio/ecommerce-platform",
    // Photo by Karola G from Pexels: https://www.pexels.com/photo/shopping-cart-next-to-a-laptop-5632397/
    thumbnail:
      "https://images.pexels.com/photos/5632397/pexels-photo-5632397.jpeg?auto=compress&cs=tinysrgb&w=1200&h=800&fit=crop",
  },
  {
    title: "Mobile Banking App",
    link: "/portfolio/mobile-banking",
    thumbnail:
      "https://images.pexels.com/photos/5980866/pexels-photo-5980866.jpeg?auto=compress&cs=tinysrgb&w=1200&h=800&fit=crop",
  },
  {
    title: "Healthcare Dashboard",
    link: "/portfolio/healthcare-dashboard",
    thumbnail:
      "https://images.pexels.com/photos/6366444/pexels-photo-6366444.jpeg?auto=compress&cs=tinysrgb&w=1200&h=800&fit=crop",
  },
  {
    title: "SaaS Analytics Platform",
    link: "/portfolio/saas-analytics",
    thumbnail:
      "https://images.pexels.com/photos/6801650/pexels-photo-6801650.jpeg?auto=compress&cs=tinysrgb&w=1200&h=800&fit=crop",
  },
  {
    title: "Real Estate Portal",
    link: "/portfolio/real-estate",
    thumbnail:
      "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1200&h=800&fit=crop&q=80",
  },
  {
    title: "Food Delivery App",
    link: "/portfolio/food-delivery",
    thumbnail:
      "https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=1200&h=800&fit=crop",
  },
  {
    title: "Fitness Tracking Platform",
    link: "/portfolio/fitness-tracking",
    thumbnail:
      "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=1200&h=800&fit=crop&q=80",
  },
  {
    title: "Education LMS",
    link: "/portfolio/education-lms",
    thumbnail:
      "https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=1200&h=800&fit=crop&q=80",
  },
  {
    title: "Fintech Dashboard",
    link: "/portfolio/fintech-dashboard",
    thumbnail:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&h=800&fit=crop&q=80",
  },
  {
    title: "Social Media Platform",
    link: "/portfolio/social-media",
    thumbnail:
      "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=1200&h=800&fit=crop&q=80",
  },
  {
    title: "Project Management Tool",
    link: "/portfolio/project-management",
    thumbnail:
      "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=1200&h=800&fit=crop&q=80",
  },
  {
    title: "Travel Booking System",
    link: "/portfolio/travel-booking",
    thumbnail:
      "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=1200&h=800&fit=crop&q=80",
  },
  {
    title: "CRM Solution",
    link: "/portfolio/crm-solution",
    thumbnail:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?w=1200&h=800&fit=crop&q=80",
  },
  {
    title: "Marketplace Platform",
    link: "/portfolio/marketplace",
    thumbnail:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1200&h=800&fit=crop&q=80",
  },
  {
    title: "IoT Dashboard",
    link: "/portfolio/iot-dashboard",
    thumbnail:
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&h=800&fit=crop&q=80",
  },
];

