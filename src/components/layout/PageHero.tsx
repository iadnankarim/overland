import React from "react";
import { cn } from "@/lib/utils";

interface PageHeroProps {
  title: string;
  subtitle?: string;
  breadcrumb?: { label: string; href: string }[];
  children?: React.ReactNode;
  className?: string;
}

export default function PageHero({ title, subtitle, breadcrumb, children, className }: PageHeroProps) {
  return (
    <section className={cn("relative bg-brand-navy text-white overflow-hidden", className)}>
      {/* Background gradient and decorative elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-brand-navy via-brand-navy to-blue-900" />
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand-blue rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-500 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />
      </div>

      <div className="relative container mx-auto px-4 py-12 md:py-16">
        {/* Breadcrumb */}
        {breadcrumb && (
          <nav className="flex items-center gap-2 text-sm text-gray-400 mb-4">
            {breadcrumb.map((item, i) => (
              <React.Fragment key={i}>
                {i > 0 && <span>/</span>}
                <a href={item.href} className="hover:text-white transition-colors">
                  {item.label}
                </a>
              </React.Fragment>
            ))}
          </nav>
        )}

        <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-3">{title}</h1>
        {subtitle && <p className="text-gray-300 text-lg max-w-2xl">{subtitle}</p>}
        {children}
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 40" fill="none" className="w-full">
          <path d="M0 40h1440V20c-240 20-480 20-720 0S240 0 0 20v20z" fill="white" />
        </svg>
      </div>
    </section>
  );
}
