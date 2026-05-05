"use client";

import {
  Wrench,
  Zap,
  Shield,
  Droplets,
  Gauge,
  Users,
  Trophy,
  CheckCircle,
  Phone,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export default function About() {
  return (
    <main className="min-h-screen  bg-[#AFFF00]/5">
      {/* Hero Section */}
      <section className="relative px-4 py-16 md:py-24 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary rounded-full blur-3xl"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-accent rounded-full blur-3xl"></div>
        </div>

        <div className="relative max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div
              className="space-y-6 animate-slideInLeft"
              style={{ animationDelay: "0.1s" }}
            >
              <div>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#AFFF00] mb-4 text-balance">
                  CarReparing <span className="text-primary">Satation</span>
                </h1>
                <p className="text-lg text-gray-800 mb-6">
                  Your trusted partner for premium automotive repair and
                  maintenance services since 2010.
                </p>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div className="bg-[#F52795] backdrop-blur border border-primary/20 rounded-lg p-4 text-center">
                  <p className="text-2xl md:text-3xl font-bold text-black">
                    500+
                  </p>
                  <p className="text-sm text-white">Vehicles Serviced</p>
                </div>
                <div className="bg-[#F5E027] backdrop-blur border border-primary/20 rounded-lg p-4 text-center">
                  <p className="text-2xl md:text-3xl font-bold text-black">
                    15+
                  </p>
                  <p className="text-sm text-white">Technicians</p>
                </div>
                <div className="bg-[#F52738] backdrop-blur border border-primary/20 rounded-lg p-4 text-center">
                  <p className="text-2xl md:text-3xl font-bold text-black">
                    98%
                  </p>
                  <p className="text-sm text-white">Satisfaction</p>
                </div>
              </div>

              <Button className="bg-[#AFFF00] cursor-pointer hover:bg-primary/90 text-black hover:text-white px-8 py-6 text-base rounded-lg">
                Get Started
              </Button>
            </div>
            {/* left site */}
            <div>
              <div className="bg-[#CF27F5]/10  rounded-2xl p-8 border border-primary/30">
                <div className="space-y-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-[#27F565]/20 rounded-lg flex items-center justify-center">
                      <Wrench className="w-6 h-6 text-[#27F565]" />
                    </div>
                    <div>
                      <p className="font-semibold text-black">
                        Professional Team
                      </p>
                      <p className="text-sm text-black/70">
                        Certified & Experienced
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-[#CF27F5]/20 rounded-lg flex items-center justify-center">
                      <Zap className="w-6 h-6 text-[#CF27F5]" />
                    </div>
                    <div>
                      <p className="font-semibold text-black">Advanced Tech</p>
                      <p className="text-sm text-black/70">Latest Equipment</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-[#275EF5]/20 rounded-lg flex items-center justify-center">
                      <Shield className="w-6 h-6 text-[#275EF5]" />
                    </div>
                    <div>
                      <p className="font-semibold text-black">Warranty</p>
                      <p className="text-sm text-black/70">
                        Guaranteed Quality
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="px-4 py-16 md:py-24 bg-secondary/50">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12 animate-fadeInUp">
            <h2 className="text-3xl md:text-4xl font-bold text-black mb-4">
              14 Years of Excellence
            </h2>
            <p className="text-gray-400 text-lg">
              Dedicated to delivering the highest quality automotive services
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                icon: Users,
                title: "Certified Technicians",
                desc: "ASE certified with continuous training and industry expertise",
              },
              {
                icon: Trophy,
                title: "Award Winning",
                desc: "Recognized for excellence in customer service and repairs",
              },
              {
                icon: Zap,
                title: "Advanced Equipment",
                desc: "State-of-the-art diagnostic and repair equipment",
              },
              {
                icon: CheckCircle,
                title: "Transparent Pricing",
                desc: "Honest estimates with no hidden charges or surprises",
              },
            ].map((item, i) => (
              <Card
                key={i}
                className="bg-card/50 border-primary/20 p-6 hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10 animate-fadeInUp"
                style={{ animationDelay: `${0.1 * (i + 1)}s` }}
              >
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-[#CF27F5]/28 rounded-lg flex items-center justify-center flex-shrink-0">
                    <item.icon className="w-6 h-6 text-[#CF27F5]" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-black mb-2">
                      {item.title}
                    </h3>
                    <p className="text-black/70 text-sm">{item.desc}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="px-4 py-16 md:py-24">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12 animate-fadeInUp">
            <h2 className="text-3xl md:text-4xl font-bold text-black mb-4">
              Our Services
            </h2>
            <p className="text-black/70 text-lg">
              Comprehensive automotive care for all your needs
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: Wrench,
                title: "Engine Repair",
                desc: "Complete engine diagnostics, repairs, and maintenance",
              },
              {
                icon: Gauge,
                title: "Transmission",
                desc: "Transmission repair and fluid exchange services",
              },
              {
                icon: Zap,
                title: "Electrical",
                desc: "Battery, alternator, and electrical system repairs",
              },
              {
                icon: Droplets,
                title: "Fluid Services",
                desc: "Oil changes, coolant, and fluid system flushes",
              },
              {
                icon: Gauge,
                title: "Performance Tuning",
                desc: "Enhance your vehicle's performance and efficiency",
              },
            ].map((service, i) => (
              <Card
                key={i}
                className="bg-card/50 border-primary/20 p-6 hover:border-primary/50 transition-all duration-300 hover:-translate-y-2 hover:shadow-lg hover:shadow-primary/10 group animate-fadeInUp"
                style={{ animationDelay: `${0.08 * (i + 1)}s` }}
              >
                <div className="bg-[#F527B4]/20 w-12 h-12 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary/30 transition-colors">
                  <service.icon className="w-6 h-6 text-[#CF27F5]" />
                </div>
                <h3 className="font-semibold text-black mb-2 text-lg">
                  {service.title}
                </h3>
                <p className="text-black/70 text-sm">{service.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-4 py-16 md:py-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-primary rounded-full blur-3xl"></div>
        </div>

        <div className="relative max-w-4xl mx-auto text-center animate-fadeInUp">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-black mb-6">
            Ready to Get Your Vehicle Serviced?
          </h2>
          <p className="text-black/70 text-lg mb-8 text-balance">
            Schedule an appointment today and experience the car repair
            difference. Emergency service available 24/7.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="bg-primary hover:bg-primary/90 text-white px-8 py-6 text-base rounded-lg">
              <Phone className="w-5 h-5 mr-2" />
              Call Now
            </Button>
            <Button
              variant="outline"
              className="border-primary/30 text-black hover:bg-primary/10 px-8 py-6 text-base rounded-lg"
            >
              Schedule Online
            </Button>
          </div>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
            <div className="p-4">
              <p className="text-primary font-bold text-xl mb-2">24/7</p>
              <p className="text-gray-400">Emergency Service</p>
            </div>
            <div className="p-4">
              <p className="text-primary font-bold text-xl mb-2">Same Day</p>
              <p className="text-gray-400">Service Available</p>
            </div>
            <div className="p-4">
              <p className="text-primary font-bold text-xl mb-2">Free</p>
              <p className="text-gray-400">Diagnostics</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
