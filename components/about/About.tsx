"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Award, Briefcase, Users, Clock3 } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">

        <div className="grid items-center gap-20 lg:grid-cols-2">

          {/* LEFT */}

          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: .8 }}
            viewport={{ once: true }}
            className="relative flex justify-center"
          >

            <div className="absolute h-[520px] w-[420px] rounded-[35px] bg-violet-600/15 blur-[90px]" />

            <div className="glass overflow-hidden rounded-[35px] border border-white/10">

              <Image
                src="/images/about.jpeg"
                alt="About"
                width={430}
                height={560}
                className="object-cover transition duration-700 hover:scale-105"
              />

            </div>

            <div className="glass absolute -right-5 bottom-10 rounded-3xl px-6 py-5">

              <h3 className="text-3xl font-black text-violet-400">
                100+
              </h3>

              <p className="text-gray-400">
                Projects
              </p>

            </div>

          </motion.div>

          {/* RIGHT */}

          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: .8 }}
            viewport={{ once: true }}
          >

            <span className="rounded-full border border-violet-500/20 bg-violet-500/10 px-5 py-2 text-sm text-violet-300">
              ABOUT ME
            </span>

            <h2 className="mt-8 text-5xl font-black leading-tight">
              Creating Stories
              <br />
              Through
              <span className="bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">
                {" "}Visual Art
              </span>
            </h2>

            <p className="mt-8 leading-8 text-gray-400">
              I'm a passionate Video Editor, Photo Editor and Creative
              Designer dedicated to transforming ideas into cinematic
              visual experiences. Every project is crafted with
              creativity, precision and storytelling.
            </p>

            <div className="mt-10 grid gap-5 sm:grid-cols-2">

              <div className="glass rounded-3xl p-6">
                <Award className="mb-4 text-violet-400" />
                <h3 className="font-bold">Premium Quality</h3>
                <p className="mt-2 text-gray-400">
                  Every project receives attention to detail.
                </p>
              </div>

              <div className="glass rounded-3xl p-6">
                <Briefcase className="mb-4 text-violet-400" />
                <h3 className="font-bold">Professional</h3>
                <p className="mt-2 text-gray-400">
                  Trusted by brands and creators.
                </p>
              </div>

              <div className="glass rounded-3xl p-6">
                <Users className="mb-4 text-violet-400" />
                <h3 className="font-bold">50+ Clients</h3>
                <p className="mt-2 text-gray-400">
                  Long-term satisfied clients.
                </p>
              </div>

              <div className="glass rounded-3xl p-6">
                <Clock3 className="mb-4 text-violet-400" />
                <h3 className="font-bold">Fast Delivery</h3>
                <p className="mt-2 text-gray-400">
                  Quality work delivered on time.
                </p>
              </div>

            </div>

          </motion.div>

        </div>

      </div>
    </section>
  );
}