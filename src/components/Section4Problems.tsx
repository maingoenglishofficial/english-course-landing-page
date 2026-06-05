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
            Từng quyết tâm học lại tiếng Anh <br /> một vài lần nhưng <br />
            <span className="underline decoration-black decoration-4 underline-offset-4">
              được vài hôm lại bỏ cuộc.
            </span>
          </h2>
        </motion.div>
      </div>
    </section>
  );
}
