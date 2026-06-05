/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";

export default function Section3Problems() {
  return (
    <section
      id="section-3"
      className="min-h-screen flex items-center justify-center bg-white py-24 px-6 md:px-12 relative overflow-hidden border-t border-neutral-100"
    >
      <div className="max-w-4xl mx-auto w-full min-h-[500px] flex flex-col justify-between relative z-10 py-12 gap-16 md:gap-0">
        {/* Pain Point 1: Top Left */}
        <div className="w-full flex justify-start">
          <motion.div
            initial={{ opacity: 0, x: -20, y: 15 }}
            whileInView={{ opacity: 1, x: 0, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
            className="space-y-4 max-w-xl text-left"
          >
            <span className="font-mono text-[9px] font-bold text-neutral-400 bg-neutral-50 border border-neutral-200 px-2 py-0.5 rounded-none uppercase select-none">
              RÀO CẢN #1
            </span>
            <p className="text-lg sm:text-xl md:text-2xl font-black leading-relaxed uppercase tracking-tight text-black">
              Ngữ pháp trên{" "}
              <span className="bg-black text-white px-3 py-1 font-black inline-block skew-x-3">
                GIẤY
              </span>{" "}
              cũng ổn <br />
              nhưng cứ nói là số ít, số nhiều, quá khứ đều dùng nguyên thể.
            </p>
          </motion.div>
        </div>

        {/* Elegant Minimalist Connecting element/indicator in the middle (Asymmetric lines) */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-40">
          <div className="relative w-40 h-40">
            <svg
              viewBox="0 0 100 100"
              className="w-full h-full text-neutral-300 stroke-current stroke-[0.75] fill-none"
            >
              <line x1="20" y1="80" x2="80" y2="20" strokeDasharray="4,4" />
              <circle cx="20" cy="80" r="1.5" className="fill-neutral-300" />
              <circle cx="80" cy="20" r="1.5" className="fill-neutral-300" />
            </svg>
          </div>
        </div>

        {/* Pain Point 2: Bottom Right */}
        <div className="w-full flex justify-end mt-12 md:mt-0">
          <motion.div
            initial={{ opacity: 0, x: 20, y: 15 }}
            whileInView={{ opacity: 1, x: 0, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="space-y-4 max-w-xl text-right flex flex-col items-end"
          >
            <span className="font-mono text-[9px] font-bold text-neutral-400 bg-neutral-50 border border-neutral-200 px-2 py-0.5 rounded-none uppercase select-none mb-1">
              RÀO CẢN #2
            </span>
            <p className="text-lg sm:text-xl md:text-2xl font-black leading-relaxed uppercase tracking-tight text-neutral-800">
              Từng quyết tâm học lại tiếng Anh <br /> một vài lần nhưng <br />
              <span className="underline decoration-black decoration-4 underline-offset-4">
                được vài hôm lại bỏ cuộc.
              </span>
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
