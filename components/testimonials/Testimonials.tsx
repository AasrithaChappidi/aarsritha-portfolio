"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Rahul Sharma",
    role: "YouTube Creator",
    review:
      "AARSRITHA transformed my videos into cinematic content. The editing quality, pacing and color grading exceeded my expectations.",
  },
  {
    name: "Priya Reddy",
    role: "Digital Marketer",
    review:
      "Professional, creative and always delivers on time. The social media designs and reels significantly improved our engagement.",
  },
  {
    name: "Arjun Kumar",
    role: "Business Owner",
    review:
      "Outstanding branding and promotional videos. Communication was smooth and the final results looked premium.",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="section">
      <div className="container">
        <div className="mb-20 text-center">
          <p className="mb-3 font-semibold uppercase tracking-[4px] text-violet-400">
            Testimonials
          </p>

          <h2 className="mb-6 text-5xl font-black">
            What Clients Say
          </h2>

          <p className="mx-auto max-w-2xl leading-8 text-gray-400">
            Client satisfaction is my biggest achievement. Here are a few words
            from people I've worked with.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {testimonials.map((item, index) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: index * 0.15,
              }}
              whileHover={{
                y: -8,
              }}
              className="glass rounded-3xl p-8"
            >
              <div className="mb-6 flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={18}
                    className="fill-yellow-400 text-yellow-400"
                  />
                ))}
              </div>

              <p className="mb-8 leading-8 text-gray-400">
                "{item.review}"
              </p>

              <div>
                <h3 className="text-xl font-bold">
                  {item.name}
                </h3>

                <p className="mt-1 text-violet-400">
                  {item.role}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}