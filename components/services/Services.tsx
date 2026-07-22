"use client";

import { motion } from "framer-motion";
import {
  Video,
  Image as ImageIcon,
  Camera,
  PenTool,
  MonitorPlay,
  Sparkles,
} from "lucide-react";

const services = [
  {
    icon: Video,
    title: "Video Editing",
    description:
      "Professional cinematic video editing for YouTube, Instagram, Reels and commercial projects.",
  },
  {
    icon: ImageIcon,
    title: "Photo Editing",
    description:
      "Premium retouching, color grading and creative edits for portraits, products and social media.",
  },
  {
    icon: Camera,
    title: "Content Creation",
    description:
      "Creative visual content designed to increase engagement and strengthen your brand identity.",
  },
  {
    icon: MonitorPlay,
    title: "Motion Graphics",
    description:
      "Eye-catching animations, transitions and motion graphics for modern digital content.",
  },
  {
    icon: PenTool,
    title: "Graphic Design",
    description:
      "Professional posters, banners, thumbnails and social media creatives with premium quality.",
  },
  {
    icon: Sparkles,
    title: "Brand Identity",
    description:
      "Creative branding solutions that give your business a unique and memorable visual presence.",
  },
];

export default function Services() {
  return (
    <section id="services" className="section">
      <div className="container">
        <div className="text-center mb-20">
          <p className="uppercase tracking-[4px] text-violet-400 font-semibold mb-3">
            Services
          </p>

          <h2 className="text-5xl font-black mb-6">
            What I Can Do
          </h2>

          <p className="max-w-2xl mx-auto text-gray-400 leading-8">
            From cinematic video editing to premium branding, I help creators,
            influencers and businesses produce stunning visual content.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                }}
                whileHover={{
                  y: -10,
                  scale: 1.02,
                }}
                className="glass rounded-3xl p-8 transition-all"
              >
                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-violet-600/20">
                  <Icon
                    size={32}
                    className="text-violet-400"
                  />
                </div>

                <h3 className="mb-4 text-2xl font-bold">
                  {service.title}
                </h3>

                <p className="leading-8 text-gray-400">
                  {service.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}