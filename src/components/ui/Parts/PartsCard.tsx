"use client";

import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ShoppingCart, Heart } from "lucide-react";
import { useState } from "react";
import Image from "next/image";

interface Part {
  id: number;
  name: string;
  category: string;
  price: number;
  image: string;
  stock: number;
  brand: string;
  description: string;
}

const parts: Part[] = [
  {
    id: 1,
    name: "Engine",
    category: "Core Parts",
    price: 2500,
    stock: 10,
    brand: "Toyota",
    image: "https://source.unsplash.com/1200x800/?car-engine",
    description: "High-performance car engine for smooth driving.",
  },
  {
    id: 2,
    name: "Brake Pads",
    category: "Safety Parts",
    price: 120,
    stock: 50,
    brand: "Bosch",
    image: "https://source.unsplash.com/1200x800/?brake-pad",
    description: "Durable brake pads for enhanced safety.",
  },
  {
    id: 3,
    name: "Car Battery",
    category: "Electrical Parts",
    price: 200,
    stock: 30,
    brand: "Exide",
    image: "https://source.unsplash.com/1200x800/?car-battery",
    description: "Long-lasting battery with fast charging.",
  },
  {
    id: 4,
    name: "Suspension Shock Absorber",
    category: "Suspension",
    price: 300,
    stock: 20,
    brand: "Monroe",
    image: "https://source.unsplash.com/1200x800/?shock-absorber",
    description: "Improves ride comfort and stability.",
  },
  {
    id: 5,
    name: "Radiator",
    category: "Cooling System",
    price: 400,
    stock: 15,
    brand: "Denso",
    image: "https://source.unsplash.com/1200x800/?car-radiator",
    description: "Efficient cooling system component.",
  },
  {
    id: 6,
    name: "Air Filter",
    category: "Maintenance Parts",
    price: 25,
    stock: 100,
    brand: "K&N",
    image: "https://source.unsplash.com/1200x800/?air-filter",
    description: "Improves engine airflow and performance.",
  },
  {
    id: 7,
    name: "Headlight",
    category: "Lighting",
    price: 150,
    stock: 40,
    brand: "Philips",
    image: "https://source.unsplash.com/1200x800/?car-headlight",
    description: "Bright LED headlights for clear visibility.",
  },
  {
    id: 8,
    name: "Clutch Plate",
    category: "Transmission",
    price: 220,
    stock: 25,
    brand: "Valeo",
    image: "https://source.unsplash.com/1200x800/?clutch-plate",
    description: "Smooth gear shifting and long life.",
  },
];

function PartsCard({ part }: { part: Part }) {
  const [isFavorite, setIsFavorite] = useState(false);
  const [isAdded, setIsAdded] = useState(false);

  const handleAddToCart = () => {
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  return (
    <Card className="overflow-hidden group cursor-pointer transition-all duration-300 hover:shadow-lg hover:-translate-y-1 bg-background border border-border">
      {/* Image Container */}
      <div className="h-40 w-full relative overflow-hidden">
        {/* <Image src={part.image} alt={part.name} fill /> */}
      </div>

      {/* Content Container */}
      <div className="p-4 flex flex-col">
        <Badge variant="outline" className="w-fit mb-2 text-xs">
          {part.category}
        </Badge>

        <h3 className="font-semibold text-sm md:text-base line-clamp-2 group-hover:text-primary transition-colors duration-300 mb-2">
          {part.name}
        </h3>

        {/* Price */}
        <div className="mb-4">
          <p className="text-xl md:text-2xl font-bold text-primary">
            ${part.price}
          </p>
        </div>

        {/* Actions */}
        <div className="flex gap-2 mt-auto">
          <button
            onClick={handleAddToCart}
            disabled={part.stock === 0}
            className="flex-1 flex items-center justify-center gap-2 bg-primary text-primary-foreground rounded-md py-2 text-sm font-medium transition-all duration-300 hover:bg-primary/90 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <ShoppingCart size={16} />
            <span className="hidden sm:inline">
              {isAdded ? "Added!" : "Add Cart"}
            </span>
            <span className="sm:hidden">Add</span>
          </button>

          <button
            onClick={() => setIsFavorite(!isFavorite)}
            className={`px-3 py-2 rounded-md transition-all duration-300 ${
              isFavorite
                ? "bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400"
                : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
            }`}
          >
            <Heart size={16} fill={isFavorite ? "currentColor" : "none"} />
          </button>
        </div>
      </div>
    </Card>
  );
}

export function PartsGrid({ selectedCategory }: { selectedCategory: string }) {
  const filteredParts =
    selectedCategory === "All"
      ? parts
      : parts.filter((part) => part.category === selectedCategory);

  return (
    <div className="w-full">
      {/* Empty State */}
      {filteredParts.length === 0 && (
        <div className="text-center py-12">
          <p className="text-muted-foreground text-lg">
            No parts found in this category.
          </p>
        </div>
      )}

      {/* Grid Container */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
        {filteredParts.map((part, index) => (
          <div
            key={part.id}
            className="animate-in fade-in slide-in-from-bottom-4"
            style={{
              animationDelay: `${index * 50}ms`,
              animationDuration: "600ms",
              animationFillMode: "both",
            }}
          >
            <PartsCard part={part} />
          </div>
        ))}
      </div>
    </div>
  );
}
