/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";

export default function Section5Targeted() {
  return (
    <section
      id="section-5"
      className="min-h-screen flex items-center justify-center py-24 px-6 relative overflow-hidden text-white text-center border-t border-neutral-900"
      style={{
        backgroundColor: "#000000",
        backgroundImage:
          "radial-gradient(circle at center, rgba(255,255,255,0.07) 0%, transparent 60%)",
      }}
    >
      {/* Premium silver cosmic glow animator */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[35rem] h-[35rem] bg-white/5 rounded-full blur-[100px] pointer-events-none animate-cosmic"></div>

      <div className="max-w-4xl mx-auto w-full z-10 text-center space-y-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-3"
        >
          {/* Header */}
          <h3 className="text-3xl sm:text-5xl md:text-7xl font-black tracking-tighter leading-none text-white max-w-3xl mx-auto">
            <span className="bg-white text-black px-4 leading-20 py-1.5 inline-block mt-2 font-black select-none text-2xl sm:text-4xl md:text-5xl">
              Vậy khóa học này <br /> dành cho bạn <br /> "NGỌNG NGỮ PHÁP"
            </span>
          </h3>
        </motion.div>
      </div>
    </section>
  );
}
