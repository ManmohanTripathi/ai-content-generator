"use client";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { ArrowRight, ChevronRight, LayoutTemplate, Sliders, BookOpen, Headphones, UserCircle } from "lucide-react";

export default function Home() {
  const features = [
    {
      icon: <LayoutTemplate className="w-6 h-6 text-white" />,
      title: "25+ templates",
      description: "Responsive, and mobile-first project on the web",
    },
    {
      icon: <Sliders className="w-6 h-6 text-white" />,
      title: "Customizable",
      description: "Components are easily customized and extendable",
    },
    {
      icon: <BookOpen className="w-6 h-6 text-white" />,
      title: "Free to Use",
      description: "Every component and plugin is well documented",
    },
    {
      icon: <Headphones className="w-6 h-6 text-white" />,
      title: "24/7 Support",
      description: "Contact us 24 hours a day, 7 days a week",
    },
  ];
  return (
    <div className="min-h-screen bg-white font-sans">
      {/* Navbar */}
      <nav className="flex items-center justify-between px-8 py-4 border-b border-gray-100">
        <div className="flex items-center gap-2">
          <Image  src ="/logo.svg" alt='Logo'  width={100}  height={100} />
        </div>
        <Link
          href="/dashboard"
          className="flex items-center gap-2 text-gray-700 font-medium hover:text-purple-600 transition-colors"
        >
          <UserCircle className="w-5 h-5 text-gray-700"/>
          Get Started
        </Link>
      </nav>
 
      {/* Hero Section */}
      <main className="relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
  <div className="neon-bg absolute inset-0" />
  <div className="neon-orb orb-1" />
  <div className="neon-orb orb-2" />
  <div className="neon-orb orb-3" />
</div>
 
        <div className="relative max-w-4xl mx-auto px-4 pt-16 pb-24 text-center">
          {/* Membership badge */}
          <div className="inline-flex items-center gap-2 border border-gray-200 rounded-full px-4 py-2 mb-8 text-sm text-gray-600 bg-white shadow-sm">
            <span>Membership-Join Now</span>
            <div className="w-6 h-6 rounded-full bg-gray-800 flex items-center justify-center">
              <ChevronRight className="w-3 h-3 text-white" />
            </div>
          </div>
 
          {/* Headline */}
          <h1 className="text-6xl font-extrabold text-gray-900 mb-6 leading-tight tracking-tight">
            AI Content{" "}
            <span className="text-purple-600">Generator</span>
          </h1>
 
          {/* Subheadline */}
          <p className="text-lg text-gray-500 max-w-xl mx-auto mb-10 leading-relaxed">
            Revolutionize your content creation with our AI-powered app,
            delivering engaging and high-quality text in seconds.
          </p>
 
          {/* CTA Button */}
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 bg-purple-600 hover:bg-purple-700 text-white font-semibold px-8 py-4 rounded-full transition-all duration-200 hover:shadow-lg hover:shadow-purple-200 hover:-translate-y-0.5"
          >
            Get started
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
 
        {/* Features Section */}
        <div className="max-w-6xl mx-auto px-8 pb-24">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="flex flex-col gap-3">
                {/* Icon */}
                <div className="w-14 h-14 rounded-2xl bg-blue-600 flex items-center justify-center shadow-md">
                  {feature.icon}
                </div>
 
                {/* Title */}
                <h3 className="font-bold text-gray-900 text-lg">{feature.title}</h3>
 
                {/* Description */}
                <p className="text-gray-500 text-sm leading-relaxed">
                  {feature.description}
                </p>
 
                {/* Learn more link */}
                <Link
                  href="/dashboard"
                  className="flex items-center gap-1 text-sm text-gray-700 font-medium hover:text-purple-600 transition-colors mt-1"
                >
                  Learn more
                  <ChevronRight className="w-4 h-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
