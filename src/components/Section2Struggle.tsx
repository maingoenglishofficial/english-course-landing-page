/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";

export default function Section2Struggle() {
  return (
    <section
      id="section-2"
      className="min-h-screen flex items-center justify-start bg-white py-24 px-6 md:px-12 relative overflow-hidden border-t border-neutral-100 text-left"
    >
      <div className="max-w-4xl mx-auto w-full z-10 text-left flex flex-col items-start">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-start justify-center text-left w-full"
        >
          {/* Left-aligned Typography layout */}
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-black leading-relaxed uppercase tracking-tight text-black max-w-3xl">
            Trong đầu muốn{" "}
            <span className="bg-black text-white px-2.5 py-0.5 font-black inline-block transform -rotate-1">
              Nói 1 kiểu
            </span>{" "}
            <br className="hidden sm:inline" />
            nhưng vì không tìm được từ diễn đạt nên buộc phải
            <span className="underline decoration-black decoration-3 underline-offset-6 font-black inline-block">
              Nói đơn giản hơn
            </span>
            .
          </h2>
        </motion.div>
      </div>
    </section>
  );
}
