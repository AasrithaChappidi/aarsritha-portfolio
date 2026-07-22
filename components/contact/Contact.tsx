"use client";

import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="mb-20 text-center">
          <p className="mb-3 font-semibold uppercase tracking-[4px] text-violet-400">
            Contact
          </p>

          <h2 className="mb-6 text-5xl font-black">
            Let's Work Together
          </h2>

          <p className="mx-auto max-w-2xl leading-8 text-gray-400">
            Have a project in mind? Whether it's video editing, photo editing,
            branding, or content creation, I'd love to hear from you.
          </p>
        </div>

        <div className="grid gap-12 lg:grid-cols-2">

          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <div className="glass flex items-center gap-5 rounded-3xl p-6">
              <div className="rounded-2xl bg-violet-600/20 p-4">
                <Mail className="text-violet-400" size={28} />
              </div>
              <div>
                <h3 className="text-xl font-semibold">Email</h3>
                <p className="text-gray-400">
                  chowdaryaasritha95@gmail.com
                </p>
              </div>
            </div>

            <div className="glass flex items-center gap-5 rounded-3xl p-6">
              <div className="rounded-2xl bg-violet-600/20 p-4">
                <Phone className="text-violet-400" size={28} />
              </div>
              <div>
                <h3 className="text-xl font-semibold">Phone</h3>
                <p className="text-gray-400">
                  +91 8712123657
                </p>
              </div>
            </div>

            <div className="glass flex items-center gap-5 rounded-3xl p-6">
              <div className="rounded-2xl bg-violet-600/20 p-4">
                <MapPin className="text-violet-400" size={28} />
              </div>
              <div>
                <h3 className="text-xl font-semibold">Location</h3>
                <p className="text-gray-400">
                  India
                </p>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.form
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass rounded-3xl p-8 space-y-6"
          >
            <input
              type="text"
              placeholder="Your Name"
              className="w-full rounded-2xl border border-white/10 bg-white/5 p-4 outline-none transition focus:border-violet-500"
            />

            <input
              type="email"
              placeholder="Your Email"
              className="w-full rounded-2xl border border-white/10 bg-white/5 p-4 outline-none transition focus:border-violet-500"
            />

            <input
              type="text"
              placeholder="Subject"
              className="w-full rounded-2xl border border-white/10 bg-white/5 p-4 outline-none transition focus:border-violet-500"
            />

            <textarea
              rows={6}
              placeholder="Your Message"
              className="w-full rounded-2xl border border-white/10 bg-white/5 p-4 outline-none transition focus:border-violet-500 resize-none"
            />

            <button
              type="submit"
              className="btn-primary w-full"
            >
              <Send className="mr-2" size={20} />
              Send Message
            </button>
          </motion.form>

        </div>
      </div>
    </section>
  );
}