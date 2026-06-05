/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { VisionGoal } from "../types";

const DIRECT_DEFAULTS: VisionGoal[] = [
  {
    id: 1,
    text: "Thảo luận chuyên môn tự nhiên với sếp & đồng nghiệp nước ngoài",
    placeholder: "",
  },
  {
    id: 2,
    text: "Tự tin đàm phán mức lương mới xứng đáng hơn",
    placeholder: "",
  },
  {
    id: 3,
    text: "Sửa triệt để lỗi nuốt âm cuối, thiếu s/es hay ed",
    placeholder: "",
  },
  {
    id: 4,
    text: "Xem phim tài liệu, đọc sách công nghệ không cần Vietsub",
    placeholder: "",
  },
  {
    id: 5,
    text: "Phản xạ giao tiếp tức thì tự nhiên không cần dịch nhẩm",
    placeholder: "",
  },
  {
    id: 6,
    text: "Tự tin đại diện công ty thuyết trình dự án trước đối tác toàn cầu",
    placeholder: "",
  },
  {
    id: 7,
    text: "Đọc hiểu tài liệu UI/UX thiết kế nhanh gốc tiếng Anh gấp đôi hiện tại",
    placeholder: "",
  },
];

export default function Section6Vision() {
  const [goals] = useState<VisionGoal[]>(DIRECT_DEFAULTS);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  // Coordinates of radiating lines on desktop from center (50%, 50%) to static blocks.
  const lines = [
    { id: 1, x1: "50%", y1: "50%", x2: "29%", y2: "22%" },
    { id: 2, x1: "50%", y1: "50%", x2: "27%", y2: "49%" },
    { id: 3, x1: "50%", y1: "50%", x2: "29%", y2: "75%" },
    { id: 4, x1: "50%", y1: "50%", x2: "71%", y2: "22%" },
    { id: 5, x1: "50%", y1: "50%", x2: "73%", y2: "49%" },
    { id: 6, x1: "50%", y1: "50%", x2: "71%", y2: "75%" },
    { id: 7, x1: "50%", y1: "48%", x2: "50%", y2: "81%" },
  ];

  return (
    <section
      id="section-6"
      className="min-h-screen bg-white py-24 px-6 md:px-12 relative overflow-hidden border-t border-neutral-200 flex flex-col justify-center"
    >
      <div className="max-w-6xl mx-auto w-full flex-grow flex flex-col justify-center">
        {/* Header - No upper tag and custom title */}
        <div className="text-center mb-0 max-w-2xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-2xl sm:text-3xl font-black text-black tracking-tight uppercase leading-tight"
          >
            Đây sẽ là bạn, sau khi học xong khóa
          </motion.h2>
        </div>

        {/* Desktop Interface with radiating arrows and lines */}
        <div className="relative w-full aspect-[4/3] max-w-4xl mx-auto min-h-[600px] md:block hidden select-none">
          {/* SVG Connector Lines Overlay */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none z-0">
            <defs>
              <marker
                id="marker-arrow"
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="6"
                markerHeight="6"
                orient="auto-start-reverse"
              >
                <path d="M 0 0 L 10 5 L 0 10 z" fill="#D4D4D8" />
              </marker>
              <marker
                id="marker-arrow-active"
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="8"
                markerHeight="8"
                orient="auto-start-reverse"
              >
                <path d="M 0 0 L 10 5 L 0 10 z" fill="#000000" />
              </marker>
            </defs>

            {lines.map((line) => {
              const isAccent = hoveredIdx === line.id;
              return (
                <g key={line.id}>
                  <motion.line
                    x1={line.x1}
                    y1={line.y1}
                    x2={line.x2}
                    y2={line.y2}
                    animate={{
                      stroke: isAccent ? "#000" : "#D4D4D8",
                      strokeWidth: isAccent ? 3 : 1.5,
                    }}
                    transition={{ duration: 0.25 }}
                    strokeDasharray={isAccent ? "none" : "5,5"}
                    strokeLinecap="round"
                    markerEnd={`url(#${isAccent ? "marker-arrow-active" : "marker-arrow"})`}
                  />
                  {isAccent && (
                    <motion.circle
                      cx={line.x2}
                      cy={line.y2}
                      r="4"
                      className="fill-black opacity-80"
                    />
                  )}
                </g>
              );
            })}
          </svg>

          {/* Central Portrait Container - BỎ HẾT BORDER CỦA HÌNH ẢNH Ở GIỮA */}
          <div className="absolute top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-52 h-52 flex items-center justify-center bg-transparent z-20 select-none">
            <img
              src="./images/face.png"
              alt="Section 6"
              className="w-full h-full object-cover"
            />
          </div>

          {/* 7 Static Bento Text Cards Mapped perfectly on Desktop */}

          {/* Card 1 */}
          <div className="absolute left-[2%] w-[25%] top-[12%] z-10">
            <VisionTextCard
              goal={goals.find((g) => g.id === 1)}
              isHovered={hoveredIdx === 1}
              onMouseEnter={() => setHoveredIdx(1)}
              onMouseLeave={() => setHoveredIdx(null)}
              number={1}
              alignment="right"
            />
          </div>

          {/* Card 2 */}
          <div className="absolute left-[0%] w-[25%] top-[41%] z-10">
            <VisionTextCard
              goal={goals.find((g) => g.id === 2)}
              isHovered={hoveredIdx === 2}
              onMouseEnter={() => setHoveredIdx(2)}
              onMouseLeave={() => setHoveredIdx(null)}
              number={2}
              alignment="right"
            />
          </div>

          {/* Card 3 */}
          <div className="absolute left-[2%] w-[25%] top-[68%] z-10">
            <VisionTextCard
              goal={goals.find((g) => g.id === 3)}
              isHovered={hoveredIdx === 3}
              onMouseEnter={() => setHoveredIdx(3)}
              onMouseLeave={() => setHoveredIdx(null)}
              number={3}
              alignment="right"
            />
          </div>

          {/* Card 4 */}
          <div className="absolute right-[2%] w-[25%] top-[12%] z-10">
            <VisionTextCard
              goal={goals.find((g) => g.id === 4)}
              isHovered={hoveredIdx === 4}
              onMouseEnter={() => setHoveredIdx(4)}
              onMouseLeave={() => setHoveredIdx(null)}
              number={4}
              alignment="left"
            />
          </div>

          {/* Card 5 */}
          <div className="absolute right-[0%] w-[25%] top-[41%] z-10">
            <VisionTextCard
              goal={goals.find((g) => g.id === 5)}
              isHovered={hoveredIdx === 5}
              onMouseEnter={() => setHoveredIdx(5)}
              onMouseLeave={() => setHoveredIdx(null)}
              number={5}
              alignment="left"
            />
          </div>

          {/* Card 6 */}
          <div className="absolute right-[2%] w-[25%] top-[68%] z-10">
            <VisionTextCard
              goal={goals.find((g) => g.id === 6)}
              isHovered={hoveredIdx === 6}
              onMouseEnter={() => setHoveredIdx(6)}
              onMouseLeave={() => setHoveredIdx(null)}
              number={6}
              alignment="left"
            />
          </div>

          {/* Card 7 */}
          <div className="absolute left-[50%] w-[34%] top-[80%] -translate-x-1/2 z-10">
            <VisionTextCard
              goal={goals.find((g) => g.id === 7)}
              isHovered={hoveredIdx === 7}
              onMouseEnter={() => setHoveredIdx(7)}
              onMouseLeave={() => setHoveredIdx(null)}
              number={7}
              alignment="center"
            />
          </div>
        </div>

        {/* Mobile responsive stacking list view */}
        <div className="md:hidden flex flex-col space-y-6 w-full max-w-md mx-auto pt-4 pb-12">
          <div className="flex flex-col items-center py-6 bg-neutral-50 rounded-none border border-neutral-200">
            <div className="w-24 h-24 bg-transparent flex items-center justify-center overflow-hidden">
              <svg viewBox="0 0 200 200" className="w-20 h-20">
                <path
                  d="M45,155 C35,110 45,60 80,40 C120,20 165,40 165,95 C165,130 175,150 180,170 C182,175 160,180 150,175 C145,160 148,125 145,110 C142,80 102,60 85,85 C75,100 85,150 78,175 C70,180 48,170 45,155 Z"
                  fill="#000000"
                />
                <path
                  d="M68,105 C65,125 80,155 105,155 C130,155 145,125 142,105"
                  fill="#ffffff"
                  stroke="#000000"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M65,112 C60,112 58,120 62,125 C64,127 68,125 68,120"
                  fill="#ffffff"
                  stroke="#000000"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                />
                <path
                  d="M142,112 C147,112 149,120 145,125 C143,127 139,125 139,120"
                  fill="#ffffff"
                  stroke="#000000"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                />
                <path
                  d="M48,110 C40,140 42,175 48,190 C50,195 56,192 56,180 C50,145 56,110 65,98 C72,88 88,80 92,72 C100,50 135,50 150,75 C162,95 170,125 178,160 C180,175 186,195 188,190 C194,165 190,120 180,95 C165,55 130,35 98,42 C70,48 52,75 48,110 Z"
                  fill="#000000"
                />
                <path
                  d="M66,95 Q82,65 110,65 Q115,80 115,95"
                  fill="none"
                  stroke="#000000"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                />
                <path
                  d="M96,52 Q94,30 102,18"
                  fill="none"
                  stroke="#000000"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                />
                <path
                  d="M78,100 Q88,94 95,98"
                  fill="none"
                  stroke="#000000"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
                <path
                  d="M112,98 Q118,94 128,100"
                  fill="none"
                  stroke="#000000"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
                <path
                  d="M76,112 C82,108 90,111 92,116"
                  fill="none"
                  stroke="#000000"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
                <path
                  d="M114,116 C116,111 124,108 130,112"
                  fill="none"
                  stroke="#000000"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
                <circle cx="85" cy="118" r="3.5" fill="#000000" />
                <circle cx="121" cy="118" r="3.5" fill="#000000" />
                <path
                  d="M102,112 C105,115 102,128 98,131"
                  fill="none"
                  stroke="#000000"
                  strokeWidth="3.8"
                  strokeLinecap="round"
                />
                <path
                  d="M98,142 Q105,148 112,142"
                  fill="none"
                  stroke="#000000"
                  strokeWidth="4.2"
                  strokeLinecap="round"
                />
              </svg>
            </div>
          </div>

          <div className="space-y-3">
            {goals.map((g) => (
              <div
                key={g.id}
                className="flex gap-4 p-4 rounded-none border border-neutral-200 bg-white hover:border-black transition-all group"
              >
                <div className="w-6 h-6 rounded-none border border-neutral-300 bg-neutral-50 text-neutral-500 font-mono text-[10px] font-bold flex items-center justify-center shrink-0 self-center">
                  {g.id}
                </div>
                <p className="text-xs text-neutral-800 font-bold leading-relaxed flex-grow">
                  {g.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

interface VisionCardProps {
  goal: VisionGoal | undefined;
  isHovered: boolean;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
  number: number;
  alignment: "left" | "right" | "center";
}

function VisionTextCard({
  goal,
  isHovered,
  onMouseEnter,
  onMouseLeave,
  number,
  alignment,
}: VisionCardProps) {
  if (!goal) return null;

  const algnClass =
    alignment === "right"
      ? "text-right"
      : alignment === "left"
        ? "text-left"
        : "text-center";

  return (
    <motion.div
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      animate={{
        scale: isHovered ? 1.02 : 1,
        borderColor: isHovered ? "#000000" : "rgb(229,231,235)",
        boxShadow: isHovered
          ? "0 8px 16px -4px rgba(0,0,0,0.05)"
          : "0 1px 2px rgba(0,0,0,0.01)",
      }}
      transition={{ duration: 0.2 }}
      className={`p-4 bg-white rounded-none border border-neutral-200/80 transition-all pointer-events-auto cursor-default ${algnClass}`}
    >
      <div
        className={`flex items-center gap-2 mb-2 ${
          alignment === "right"
            ? "justify-end"
            : alignment === "left"
              ? "justify-start"
              : "justify-center"
        }`}
      >
        <span className="font-mono text-[9px] font-bold text-neutral-400 bg-neutral-50 border border-neutral-200 px-2 py-0.5 rounded-none uppercase select-none">
          MỤC TIÊU {number}
        </span>
      </div>

      <p className="font-sans text-xs text-neutral-800 leading-relaxed font-bold">
        {goal.text}
      </p>
    </motion.div>
  );
}
