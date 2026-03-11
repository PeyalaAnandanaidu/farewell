"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, GraduationCap } from "lucide-react";
import { cn } from "@/lib/utils";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Flow", href: "#events" },
  { label: "Gallery", href: "#gallery" },
  { label: "Memories", href: "#memories" },
  { label: "Coordinators", href: "/coordinators" },
  { label: "Dashboard", href: "/dashboard" },
  { label: "Admin", href: "/admin" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* Desktop Navbar */}
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={cn(
          "fixed top-4 left-1/2 -translate-x-1/2 z-50 hidden md:flex items-center gap-1 px-6 py-3 rounded-full transition-all duration-300",
          scrolled
            ? "glass shadow-2xl shadow-purple-900/30 border border-white/10"
            : "glass border border-white/5"
        )}
      >
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 mr-4">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
            <GraduationCap size={16} className="text-white" />
          </div>
          <span className="font-heading font-bold text-sm gradient-text">Farewell 2026</span>
        </Link>

        {/* Links */}
        {navLinks.map((link) => (
          <NavLink key={link.href} href={link.href} label={link.label} pathname={pathname} />
        ))}
      </motion.nav>

      {/* Mobile Navbar */}
      <motion.div
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="fixed top-4 left-4 right-4 z-50 md:hidden"
      >
        <div className="glass rounded-2xl border border-white/10 flex items-center justify-between px-4 py-3">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
              <GraduationCap size={14} className="text-white" />
            </div>
            <span className="font-heading font-bold text-sm gradient-text">Farewell 2026</span>
          </Link>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="p-1 rounded-lg hover:bg-white/10 transition-colors"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="mt-2 glass rounded-2xl border border-white/10 overflow-hidden"
            >
              {navLinks.map((link) => {
                const isHash = link.href.startsWith("#");
                const isActive = isHash ? false : pathname === link.href;

                const baseClasses = cn(
                  "block px-5 py-3 text-sm font-medium transition-colors hover:bg-white/10",
                  isActive ? "text-purple-400" : "text-white/70"
                );

                if (isHash && pathname === "/") {
                  return (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={(e) => {
                        e.preventDefault();
                        setMenuOpen(false);
                        const el = document.querySelector(link.href);
                        if (el) {
                          window.scrollTo({
                            top: el.getBoundingClientRect().top + window.scrollY - 80,
                            behavior: "smooth"
                          });
                        }
                      }}
                      className={baseClasses}
                    >
                      {link.label}
                    </a>
                  );
                }

                return (
                  <Link
                    key={link.href}
                    href={isHash ? `/${link.href}` : link.href}
                    onClick={() => setMenuOpen(false)}
                    className={baseClasses}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </>
  );
}

function NavLink({ href, label, pathname }: { href: string; label: string; pathname: string }) {
  const isHash = href.startsWith("#");
  const isActive = isHash ? false : (pathname === href || (href !== "/" && pathname.startsWith(href)));

  const linkProps = {
    href: isHash ? (pathname === "/" ? href : `/${href}`) : href,
    className: "relative group px-3 py-1.5 inline-block"
  };

  const InnerContent = (
    <>
      <span
        className={cn(
          "text-sm font-medium transition-colors duration-200 relative z-10",
          isActive ? "text-purple-300" : "text-white/70 group-hover:text-white"
        )}
      >
        {label}
      </span>
      {/* Hover background */}
      <motion.div
        className="absolute inset-0 rounded-full bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
        layoutId={`nav-hover-${label}`}
      />
      {/* Active indicator */}
      {isActive && (
        <motion.div
          layoutId="nav-active"
          className="absolute bottom-0.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-purple-400"
        />
      )}
    </>
  );

  if (isHash && pathname === "/") {
    return (
      <a {...linkProps} onClick={(e) => {
        e.preventDefault();
        const el = document.querySelector(href);
        if (el) {
          window.scrollTo({
            top: el.getBoundingClientRect().top + window.scrollY - 80,
            behavior: "smooth"
          });
        }
      }}>
        {InnerContent}
      </a>
    );
  }

  return <Link {...linkProps}>{InnerContent}</Link>;
}
