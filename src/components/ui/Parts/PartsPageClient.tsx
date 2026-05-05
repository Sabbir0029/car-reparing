"use client";

import { PartsGrid } from "@/components/ui/Parts/PartsCard";
import { useState } from "react";

const categories = [
  "All",
  "Lighting",
  "Maintenance Parts",
  "Transmission",
  "Cooling System",
  "Suspension",
  "Electrical Parts",
  "Safety Parts",
  "Core Parts",
];

export default function PartsPageClient() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  return (
    <main className="min-h-screen bg-background py-16">
      {/* Header Section */}
      <div className="border-b border-border bg-muted/50  top-0 z-10">
        <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-8">
          <div className="flex flex-col gap-2">
            <h1 className="text-3xl md:text-4xl font-bold text-foreground">
              All Parts
            </h1>
            <p className="text-muted-foreground">
              Browse our extensive catalog of high-quality car parts, from
              engines to brakes, all at competitive prices. Find the perfect fit
              for your vehicle and get back on the road with confidence.
            </p>
          </div>

          {/* Filters Section */}
          <div className="mt-4 flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  selectedCategory === category
                    ? "bg-primary text-primary-foreground shadow-md scale-105"
                    : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Parts Grid */}
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        <PartsGrid selectedCategory={selectedCategory} />
      </div>
    </main>
  );
}
