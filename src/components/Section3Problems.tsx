/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";

export default function Section2Struggle() {
  return (
    <section
      id="section-3"
      className="min-h-screen flex items-center justify-start bg-white py-24 px-6 md:px-12 relative overflow-hidden border-t border-neutral-100 text-right"
    >
      <div className="max-w-4xl mx-auto w-full z-10 text-right flex flex-col items-end">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-end justify-center text-right w-full"
        >
          {/* Left-aligned Typography layout */}
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-black leading-relaxed uppercase tracking-tight text-black max-w-3xl">
            Ngữ pháp trên{" "}
            <span className="bg-black text-white px-3 py-1 font-black inline-block skew-x-3">
              GIẤY
            </span>{" "}
            cũng ổn <br />
            nhưng cứ nói là số ít, số nhiều, quá khứ đều dùng nguyên thể.
          </h2>
        </motion.div>
      </div>
    </section>
  );
}
