"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    title: "Cinematic Travel Film",
    category: "Video Editing",
    year: "2026",
    image: "/images/project1.jpeg",
    featured: true,
  },
  {
    title: "Brand Commercial",
    category: "Commercial",
    year: "2026",
    image: "/images/project2.png",
  },
  {
    title: "Instagram Reel",
    category: "Social Media",
    year: "2025",
    image: "/images/project3.png",
  },
  {
    title: "Creative Poster",
    category: "Graphic Design",
    year: "2025",
    image: "/images/project4.png",
  },
  {
    title: "Photo Manipulation",
    category: "Photo Editing",
    year: "2025",
    image: "/images/project5.png",
  },
  {
    title: "Color Grading",
    category: "Post Production",
    year: "2024",
    image: "/images/project6.png",
  },
];

export default function Portfolio() {
  return (
    <section id="portfolio" className="section">
      <div className="container">

        {/* Header */}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20 text-center"
        >
          <span className="inline-block rounded-full border border-violet-500/20 bg-violet-500/10 px-5 py-2 text-sm text-violet-300">
            SELECTED WORK
          </span>

          <h2 className="mt-8 text-6xl font-black">
            Featured Portfolio
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-gray-400">
            Every project is crafted with storytelling, cinematic editing,
            color grading and premium visual design.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            {["All", "Videos", "Commercial", "Design", "Photo"].map((item) => (
              <button
                key={item}
                className="rounded-full border border-white/10 bg-white/5 px-6 py-3 text-sm transition hover:bg-violet-600"
              >
                {item}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Featured Project */}

        {projects
          .filter((p) => p.featured)
          .map((project) => (
            <motion.div
              key={project.title}
              whileHover={{ y: -8 }}
              className="group relative mb-10 overflow-hidden rounded-[35px] border border-white/10"
            >
              <Image
                src={project.image}
                alt={project.title}
                width={1600}
                height={900}
                className="h-[600px] w-full object-cover transition duration-700 group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />

              <div className="absolute bottom-0 left-0 right-0 p-12">

                <span className="rounded-full bg-violet-600 px-4 py-2 text-sm">
                  FEATURED
                </span>

                <h3 className="mt-6 text-5xl font-black">
                  {project.title}
                </h3>

                <p className="mt-4 max-w-xl text-gray-300">
                  {project.category} • {project.year}
                </p>

                <button className="mt-8 flex items-center gap-2 rounded-full bg-white px-6 py-4 font-semibold text-black transition hover:scale-105">
                  View Project
                  <ArrowUpRight size={20} />
                </button>

              </div>
            </motion.div>
          ))}

        {/* Other Projects */}

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">

          {projects
            .filter((p) => !p.featured)
            .map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  delay: index * 0.08,
                }}
                whileHover={{
                  y: -10,
                }}
                className="group overflow-hidden rounded-[30px] border border-white/10 bg-white/5 backdrop-blur-xl"
              >
                <div className="overflow-hidden">

                  <Image
                    src={project.image}
                    alt={project.title}
                    width={700}
                    height={500}
                    className="h-72 w-full object-cover transition duration-700 group-hover:scale-110"
                  />

                </div>

                <div className="p-8">

                  <p className="text-sm uppercase tracking-[3px] text-violet-300">
                    {project.category}
                  </p>

                  <h3 className="mt-3 text-2xl font-bold">
                    {project.title}
                  </h3>

                  <div className="mt-6 flex items-center justify-between">

                    <span className="text-gray-400">
                      {project.year}
                    </span>

                    <button className="flex h-12 w-12 items-center justify-center rounded-full border border-white/10 transition group-hover:rotate-45 group-hover:bg-violet-600">
                      <ArrowUpRight />
                    </button>

                  </div>

                </div>

              </motion.div>
            ))}

        </div>

      </div>
    </section>
  );
}