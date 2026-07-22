"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-24"
    >
      <div className="container">
        <div className="grid items-center gap-16 lg:grid-cols-2">

          {/* LEFT */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-violet-500/20 bg-violet-500/10 px-5 py-2 text-sm font-medium text-violet-300 backdrop-blur-xl">
              ✨ Available For Freelance
            </div>

            <h1 className="mt-8 text-6xl font-black leading-[0.95] lg:text-8xl">
              Crafting
              <br />
              <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-cyan-400 bg-clip-text text-transparent">
                Visual Stories
              </span>
            </h1>

            <p className="mt-8 max-w-xl text-lg leading-8 text-gray-400">
              Professional Video Editor, Photo Editor & Content Creator creating
              cinematic edits, YouTube videos, Instagram reels, commercials and
              premium visual experiences.
            </p>

            <div className="mt-10 flex flex-wrap gap-5">
              <a
                href="#portfolio"
                className="btn-primary flex items-center gap-2"
              >
                View Portfolio
                <ArrowRight size={18} />
              </a>

              <a
                href="#showcase"
                className="btn-secondary flex items-center gap-2"
              >
                <Play size={18} />
                Watch Reel
              </a>
            </div>

            <div className="mt-16 grid grid-cols-3 gap-8">
              <div>
                <h2 className="text-4xl font-black text-violet-400">100+</h2>
                <p className="mt-2 text-gray-400">Projects</p>
              </div>

              <div>
                <h2 className="text-4xl font-black text-violet-400">50+</h2>
                <p className="mt-2 text-gray-400">Clients</p>
              </div>

              <div>
                <h2 className="text-4xl font-black text-violet-400">3+</h2>
                <p className="mt-2 text-gray-400">Years</p>
              </div>
            </div>
          </motion.div>

          {/* RIGHT */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative flex justify-center"
          >
            {/* Glow */}
            <div className="absolute h-[520px] w-[520px] rounded-full bg-violet-600/20 blur-[120px]" />

            {/* Border */}
            <div className="absolute h-[560px] w-[430px] rounded-[35px] border border-white/10" />

            {/* Image */}
            <div className="relative overflow-hidden rounded-[35px] border border-white/10 shadow-[0_40px_120px_rgba(0,0,0,.5)]">
              <Image
                src="/images/hero.jpeg"
                alt="Hero"
                width={430}
                height={560}
                priority
                className="object-cover transition duration-700 hover:scale-105"
              />
            </div>

            {/* Rating Card */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{
                repeat: Infinity,
                duration: 3,
              }}
              className="glass absolute -left-8 bottom-12 rounded-3xl px-6 py-5"
            >
              <h2 className="text-3xl font-black">★★★★★</h2>
              <p className="text-sm text-gray-400">Top Rated Editor</p>
            </motion.div>

            {/* Experience Card */}
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{
                repeat: Infinity,
                duration: 4,
              }}
              className="glass absolute -right-8 top-12 rounded-3xl px-6 py-5"
            >
              <h2 className="text-3xl font-black text-violet-400">3+</h2>
              <p className="text-sm text-gray-400">Years Experience</p>
            </motion.div>
          </motion.div>

        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 12, 0] }}
        transition={{
          repeat: Infinity,
          duration: 2,
        }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <div className="flex h-12 w-7 justify-center rounded-full border border-white/20">
          <div className="mt-2 h-3 w-3 rounded-full bg-violet-500" />
        </div>
      </motion.div>
    </section>
  );
}