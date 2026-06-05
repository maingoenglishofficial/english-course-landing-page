/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { motion } from "motion/react";
import Section1Hook from "./components/Section1Hook";
import Section2Struggle from "./components/Section2Struggle";
import Section3Problems from "./components/Section3Problems";
import Section5Targeted from "./components/Section5Targeted";
import Section6Vision from "./components/Section6Vision";
import Section7Courses from "./components/Section7Courses";
import Footer from "./components/Footer";
import Section4Problems from "./components/Section4Problems";

const SECTIONS = [
  { id: "section-1", title: "KHỞI ĐỘNG . 01", label: "01 // KHỞI ĐỘNG" },
  { id: "section-2", title: "BẾ TẮC . 02", label: "02 // BẾ TẮC" },
  { id: "section-3", title: "RÀO CẢN . 03", label: "03 // RÀO CẢN & VÒNG LẶP" },
  { id: "section-4", title: "VÒNG LẶP . 04", label: "04 // VÒNG LẶP" },
  { id: "section-5", title: "PHÁ KÉN", label: "04 // PHÁ KÉN TÌM GIẢI PHÁP" },
  { id: "section-6", title: "SAU KHÓA HỌC", label: "05 // PHIÊN BẢN SAU KHÓA HỌC" },
  // { id: "section-7", title: "KHÓA HỌC HIỆN CÓ", label: "06 // DANH SÁCH KHÓA HỌC" }
];

export default function App() {
  const [activeSection, setActiveSection] = useState("section-1");

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      const sectionIds = SECTIONS.map(s => s.id);
      let currentSection = "section-1";
      const scrollPosition = window.scrollY + window.innerHeight / 3;

      for (const id of sectionIds) {
        const element = document.getElementById(id);
        if (element) {
          const offsetTop = element.offsetTop;
          if (scrollPosition >= offsetTop) {
            currentSection = id;
          }
        }
      }
      setActiveSection(currentSection);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="relative font-sans antialiased text-black bg-white min-h-screen">
      
      {/* 
        Floating Header - Hidden per user request:
        "1. Tạm thời ẩn phần header đi giúp tôi"
        To maintain the codebase, we keep elements commented out here instead of deleting them.
      */}
      {/* 
      <header className="fixed top-0 inset-x-0 bg-white/80 backdrop-blur-md z-40 border-b border-neutral-200 px-6 py-4 transition-all">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 bg-black rounded-full animate-pulse"></span>
            <div className="flex flex-col">
              <span className="font-black text-sm tracking-tight text-black uppercase">
                Tiếng Anh 9 Tháng
              </span>
              <span className="text-[9px] font-mono tracking-widest text-neutral-400 -mt-1 uppercase">
                Phản xạ đột phá
              </span>
            </div>
          </div>
          <div>
            <button 
              onClick={() => scrollToSection("section-6")}
              className="px-4 py-2 bg-black hover:bg-neutral-800 text-white font-sans text-xs font-bold rounded-none tracking-widest uppercase shadow-sm cursor-pointer transition-all duration-300 border border-black"
            >
              Vẽ lộ trình
            </button>
          </div>
        </div>
      </header> 
      */}

      {/* 2 LEFT VERTICAL NAV BARS (Floating side-by-side on desktop) */}
      <div className="fixed left-6 top-1/2 -translate-y-1/2 z-50 hidden lg:flex items-center gap-4 select-none max-w-xs">
        
        {/* NAV 1: Vertical Dot Timeline Tracker */}
        <div className="relative flex flex-col items-center gap-4 bg-white/60 backdrop-blur-md border border-neutral-200/60 p-2.5 py-5 rounded-full shadow-md">
          {/* Connecting line background path */}
          <div className="absolute top-6 bottom-6 w-[1px] bg-neutral-200"></div>
          
          {SECTIONS.map((sec) => {
            const isActive = activeSection === sec.id;
            return (
              <button
                key={`dot-${sec.id}`}
                onClick={() => scrollToSection(sec.id)}
                className="w-4.5 h-4.5 rounded-full flex items-center justify-center relative cursor-pointer group focus:outline-none z-10"
                title={sec.label}
              >
                {/* Active pulse boundary indicator */}
                {isActive && (
                  <motion.span
                    layoutId="activeDotRing"
                    className="absolute inset-0 rounded-full bg-black/10 border border-black"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                {/* Inner active marker dot */}
                <span
                  className={`w-1.5 h-1.5 rounded-full transition-colors duration-300 ${
                    isActive ? "bg-black" : "bg-neutral-300 group-hover:bg-neutral-600"
                  }`}
                />
              </button>
            );
          })}
        </div>

        {/* NAV 2: Mini Text Labels Index directory */}
        <div className="flex flex-col gap-2.5 font-mono text-[9px] font-bold text-neutral-400 bg-white/60 backdrop-blur-md border border-neutral-200/60 p-3 py-4 rounded-none shadow-md">
          {SECTIONS.map((sec) => {
            const isActive = activeSection === sec.id;
            return (
              <button
                key={`label-${sec.id}`}
                onClick={() => scrollToSection(sec.id)}
                className={`text-left hover:text-black uppercase tracking-wider transition-colors duration-200 cursor-pointer focus:outline-none whitespace-nowrap pl-2 border-l-2 ${
                  isActive 
                    ? "text-black border-black font-black" 
                    : "border-transparent text-neutral-400 font-medium"
                }`}
              >
                {sec.title}
              </button>
            );
          })}
        </div>

      </div>

      {/* Main flow of responsive visual Sections */}
      <main>
        <Section1Hook />
        <Section2Struggle />
        <Section3Problems />
        <Section4Problems />
        <Section5Targeted />
        <Section6Vision />
        {/* <Section7Courses /> */}
      </main>

      {/* Structured Footer */}
      <Footer />
    </div>
  );
}
