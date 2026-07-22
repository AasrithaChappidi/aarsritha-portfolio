"use client";

import { Instagram, Linkedin, Youtube } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 mt-24">
      <div className="container py-12">

        <div className="flex flex-col items-center gap-8">

          <h2 className="text-3xl font-black tracking-[6px]">
            AARSRITHA
          </h2>

          <p className="text-gray-400 text-center">
            Video Editor • Photo Editor • Content Creator
          </p>

          <div className="flex flex-wrap justify-center gap-8 text-gray-400">
            <a href="#home" className="hover:text-violet-400">Home</a>
            <a href="#about" className="hover:text-violet-400">About</a>
            <a href="#services" className="hover:text-violet-400">Services</a>
            <a href="#portfolio" className="hover:text-violet-400">Portfolio</a>
            <a href="#contact" className="hover:text-violet-400">Contact</a>
          </div>

          <div className="flex gap-6">
            <a href="#" className="hover:text-violet-400 transition">
              <Instagram />
            </a>

            <a href="#" className="hover:text-violet-400 transition">
              <Youtube />
            </a>

            <a href="#" className="hover:text-violet-400 transition">
              <Linkedin />
            </a>
          </div>

          <div className="h-px w-full bg-white/10" />

          <p className="text-sm text-gray-500 text-center">
            © 2026 AARSRITHA. All Rights Reserved.
          </p>

        </div>
      </div>
    </footer>
  );
}