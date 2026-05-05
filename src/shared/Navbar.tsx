/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useState, useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import Image from "next/image";
import logo from "../asset/logo.png";
import LogoutBut from "./LogoutBut";

export function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [authenticated, setAuthenticated] = useState(false);
  const lenis = useLenis();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
  const getCookie = (name: string) => {
    if (typeof document === "undefined") return null;
    const value = `; ${document.cookie}`;
    const parts = value.split(`; ${name}=`);
    if (parts.length === 2) return parts.pop()?.split(";").shift() ?? null;
    return null;
  };

  const isLoggedIn = getCookie("isLoggedIn");
  console.log("isLoggedIn", isLoggedIn);
  setAuthenticated(isLoggedIn === "true");
}, [pathname]);

  const scrollToSection = (href: string) => {
    // If the link is an absolute path (page route), navigate to it
    if (href.startsWith("/")) {
      router.push(href);
      setMobileMenuOpen(false);
      return;
    }

    // Otherwise treat it as an in-page target (id or selector)
    let targetId = href;
    if (href.startsWith("#")) targetId = href.slice(1);

    const element =
      document.getElementById(targetId) || document.querySelector(href);
    if (element) {
      if (lenis) {
        lenis.scrollTo(element, { offset: -100 });
      } else if ((element as HTMLElement).scrollIntoView) {
        (element as HTMLElement).scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    }

    setMobileMenuOpen(false);
  };

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "All Parts", href: "/all-parts" },
    { label: "Our Services", href: "/our-services" },
    { label: "Contact", href: "/contact" },
    { label: "My Services", href: "/my-services" },
  ];


  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: "spring", stiffness: 100, damping: 20 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#121212]/95 backdrop-blur-md border-b border-white/10"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <Image src={logo} alt="Car Repairing Station" width={80} height={30} />

        {/* Navigation Links */}
        <div className="hidden md:flex items-center gap-4">
          {navLinks.map((item, i) => (
            <motion.button
              key={item.label}
              onClick={() => scrollToSection(item.href)}
              className={`text-sm font-medium tracking-wide cursor-pointer transition-colors relative ${
                scrolled
                  ? "text-white/80 hover:text-[#AFFF00]"
                  : "text-[#121212]/80 hover:text-[#121212]"
              }`}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: i * 0.1,
                duration: 0.4,
                ease: [0.25, 0.4, 0.25, 1],
              }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {item.label}
              <motion.span
                className="absolute -bottom-1 left-0 w-full h-0.5 bg-[#AFFF00] origin-left"
                initial={{ scaleX: 0 }}
                whileHover={{ scaleX: 1 }}
                transition={{ duration: 0.3, ease: [0.25, 0.4, 0.25, 1] }}
              />
            </motion.button>
          ))}

          {
            authenticated && (
              <Link href="/dashboard">Dashboard
              </Link>
            )
          }
        </div>

        <div className="flex items-center gap-4">
          {authenticated ? (
            <>
            <LogoutBut />
            </>
          ) : (
            <>
              <Link href="/login">
                <motion.button
                  className={`hidden md:inline-block px-5 py-2.5 cursor-pointer rounded-full font-bold text-sm tracking-wide transition-colors ${
                    scrolled
                      ? "bg-[#AFFF00] text-[#121212]"
                      : "bg-[#AFFF00] text-[#121212]"
                  }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Login
                </motion.button>
              </Link>

              <Link href="/register">
                <motion.button
                  className={`hidden md:inline-block px-5 py-2.5 cursor-pointer rounded-full font-bold text-sm tracking-wide transition-colors ${
                    scrolled
                      ? "bg-[#AFFF00] text-[#121212]"
                      : "bg-[#AFFF00] text-[#121212]"
                  }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Register
                </motion.button>
              </Link>
            </>
          )}
        </div>

        <motion.button
          className="md:hidden p-2"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          whileTap={{ scale: 0.9 }}
        >
          <AnimatePresence mode="wait">
            {mobileMenuOpen ? (
              <motion.div
                key="close"
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <X className={scrolled ? "text-white" : "text-[#121212]"} />
              </motion.div>
            ) : (
              <motion.div
                key="menu"
                initial={{ rotate: 90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: -90, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <Menu className={scrolled ? "text-white" : "text-[#121212]"} />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.button>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.25, 0.4, 0.25, 1] }}
            className="md:hidden bg-[#121212]/95 backdrop-blur-md border-t border-white/10 overflow-hidden"
          >
            <div className="px-6 py-4 space-y-4">
              {navLinks.map((item, i) => (
                <motion.button
                  key={item.label}
                  onClick={() => scrollToSection(item.href)}
                  className="block w-full text-left text-white/80 hover:text-[#AFFF00] text-lg font-medium py-2"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                >
                  {item.label}
                </motion.button>
              ))}
              <motion.button
                className="w-full bg-[#AFFF00] text-[#121212] px-6 py-3 rounded-full font-bold text-sm tracking-wide mt-4 cursor-pointer"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                Get 25% Off
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
function useLenis(): any {
  if (typeof window === "undefined") return null;
  return (window as any).lenis ?? null;
}
