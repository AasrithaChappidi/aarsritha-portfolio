"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";

const links = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Services", href: "#services" },
  { name: "Portfolio", href: "#portfolio" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className="fixed top-0 left-0 right-0 z-50 flex justify-center px-5 py-5"
    >
      <nav
        className={`w-full max-w-7xl rounded-full transition-all duration-300 ${
          scrolled
            ? "border border-white/10 bg-black/70 shadow-2xl backdrop-blur-2xl"
            : "bg-transparent"
        }`}
      >
        <div className="flex items-center justify-between px-8 py-4">

          <a
            href="#home"
            className="text-2xl font-black tracking-[4px]"
          >
            AARSRITHA
          </a>

          <div className="hidden items-center gap-8 lg:flex">
            {links.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="relative text-gray-300 transition hover:text-white"
              >
                {item.name}

                <span className="absolute -bottom-2 left-0 h-[2px] w-0 bg-violet-500 transition-all duration-300 hover:w-full" />
              </a>
            ))}
          </div>

          <a
            href="#contact"
            className="hidden rounded-full bg-violet-600 px-6 py-3 font-semibold transition hover:scale-105 hover:bg-violet-500 lg:block"
          >
            Hire Me
          </a>

          <button
            className="lg:hidden"
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>

        </div>

        {open && (
          <div className="border-t border-white/10 px-8 pb-6 lg:hidden">
            <div className="mt-4 flex flex-col gap-4">
              {links.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="text-gray-300 transition hover:text-white"
                >
                  {item.name}
                </a>
              ))}

              <a
                href="#contact"
                className="mt-3 rounded-full bg-violet-600 px-6 py-3 text-center font-semibold"
              >
                Hire Me
              </a>
            </div>
          </div>
        )}
      </nav>
    </motion.header>
  );
}