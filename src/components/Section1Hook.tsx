/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";

export default function Section1Hook() {
  return (
    <section
      id="section-1"
      className="min-h-screen flex flex-col items-end justify-center bg-white py-24 px-6 md:px-12 relative overflow-hidden text-right"
    >
      <div className="max-w-4xl mx-auto w-full z-10 flex flex-col items-end justify-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-4 w-full flex flex-col items-end"
        >
          {/* Heading - large bold sans-serif, right-aligned */}
          <h1 className="text-3xl sm:text-5xl md:text-7xl font-black leading-tight uppercase tracking-tighter text-black font-sans max-w-4xl text-right">
            <s>12 năm</s> học tiếng Anh mà không nói được?{" "}
            <br className="hidden md:inline" />
            <span className="relative select-none inline-block mt-3 bg-black text-white px-4 py-1.5 sm:px-6 sm:py-2.5 cursor-default transform hover:scale-[1.01] transition-transform duration-300">
              9 tháng thôi.
            </span>
          </h1>
        </motion.div>
      </div>

      {/* Elegant minimalist scroll cue - positioned to the right to match alignment */}
      <div className="absolute bottom-10 right-6 md:right-12 flex items-center gap-2">
        <span className="w-1.5 h-1.5 bg-neutral-900 rounded-full animate-bounce"></span>
        <span className="font-mono text-[9px] tracking-widest text-neutral-400 uppercase select-none">
          Cuộn xuống để khám phá
        </span>
      </div>
    </section>
  );
}
