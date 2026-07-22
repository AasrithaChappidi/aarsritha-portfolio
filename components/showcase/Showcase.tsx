"use client";

import { motion } from "framer-motion";

const videos = [
  {
    title: "Cinematic Edit",
    file: "/videos/project1.MP4",
  },
  {
    title: "Creative Reel",
    file: "/videos/project2.mp4",
  },
  {
    title: "Commercial Edit",
    file: "/videos/project3.mp4",
  },
];

export default function Showcase() {
  return (
    <section id="showcase" className="section">
      <div className="container">

        <div className="mb-20 text-center">
          <p className="mb-3 uppercase tracking-[4px] text-violet-400 font-semibold">
            Showcase
          </p>

          <h2 className="mb-6 text-5xl font-black">
            Motion Portfolio
          </h2>

          <p className="mx-auto max-w-2xl leading-8 text-gray-400">
            Watch a selection of my recent edits, cinematic reels and commercial
            projects that showcase my storytelling and editing skills.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {videos.map((video, index) => (
            <motion.div
              key={video.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: index * 0.15,
              }}
              whileHover={{
                y: -8,
              }}
              className="glass overflow-hidden rounded-3xl"
            >
              <div className="aspect-[9/16] bg-black">
                <video
                  className="h-full w-full object-cover"
                  src={video.file}
                  autoPlay
                  muted
                  loop
                  playsInline
                  controls
                />
              </div>

              <div className="p-6">
                <h3 className="text-2xl font-bold">
                  {video.title}
                </h3>

                <p className="mt-3 text-gray-400">
                  Premium editing with cinematic transitions, smooth motion,
                  color grading and engaging storytelling.
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}