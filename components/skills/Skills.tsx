"use client";

import { motion } from "framer-motion";

const skills = [
  { name: "Adobe Premiere Pro", level: 95 },
  { name: "Adobe After Effects", level: 90 },
  { name: "Adobe Photoshop", level: 92 },
  { name: "Adobe Lightroom", level: 88 },
  { name: "DaVinci Resolve", level: 85 },
  { name: "Content Creation", level: 96 },
  { name: "Color Grading", level: 91 },
  { name: "Motion Graphics", level: 87 },
];

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">

        <div className="mb-20 text-center">
          <p className="mb-3 font-semibold uppercase tracking-[4px] text-violet-400">
            Skills
          </p>

          <h2 className="mb-6 text-5xl font-black">
            Professional Skills
          </h2>

          <p className="mx-auto max-w-2xl leading-8 text-gray-400">
            I work with industry-standard creative tools to deliver
            high-quality visual content for businesses, creators,
            influencers and brands.
          </p>
        </div>

        <div className="grid gap-12 lg:grid-cols-2">

          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: index * 0.08,
              }}
            >
              <div className="mb-3 flex justify-between">
                <span className="font-semibold">
                  {skill.name}
                </span>

                <span className="text-violet-400">
                  {skill.level}%
                </span>
              </div>

              <div className="h-3 overflow-hidden rounded-full bg-white/10">

                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{
                    width: `${skill.level}%`,
                  }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 1,
                    delay: index * 0.08,
                  }}
                  className="h-full rounded-full bg-gradient-to-r from-violet-500 to-cyan-400"
                />

              </div>
            </motion.div>
          ))}

        </div>

        <div className="mt-20 grid gap-6 md:grid-cols-4">

          <div className="glass rounded-3xl p-8 text-center">
            <h3 className="text-5xl font-black text-violet-400">
              100+
            </h3>
            <p className="mt-3 text-gray-400">
              Projects
            </p>
          </div>

          <div className="glass rounded-3xl p-8 text-center">
            <h3 className="text-5xl font-black text-violet-400">
              50+
            </h3>
            <p className="mt-3 text-gray-400">
              Clients
            </p>
          </div>

          <div className="glass rounded-3xl p-8 text-center">
            <h3 className="text-5xl font-black text-violet-400">
              3+
            </h3>
            <p className="mt-3 text-gray-400">
              Years
            </p>
          </div>

          <div className="glass rounded-3xl p-8 text-center">
            <h3 className="text-5xl font-black text-violet-400">
              24/7
            </h3>
            <p className="mt-3 text-gray-400">
              Support
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}