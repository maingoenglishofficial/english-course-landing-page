/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ReactNode } from "react";
import { motion } from "motion/react";
import { BookOpen, Mic, RefreshCw, Compass } from "lucide-react";

interface CourseCard {
  id: string;
  tag: string;
  title: string;
  description: string;
  focus: string[];
  duration: string;
  icon: ReactNode;
}

export default function Section7Courses() {
  const courses: CourseCard[] = [
    {
      id: "course-1",
      tag: "PHÁT ÂM CĂN BẢN",
      title: 'Lớp Chữa "Ngọng" Phát Âm',
      description:
        "Sửa triệt để rào cản nuốt âm đuôi (-s/-es/-ed) & phản xạ phát âm tự nhiên.",
      focus: [
        "Luyện cơ miệng & vị trí đặt lưỡi chuẩn",
        "Triệt tiêu thói quen nuốt âm đuôi kinh niên",
        "Nguyên âm đơn, nguyên âm kép & trọng âm câu",
      ],
      duration: "Thời lượng: 9 Tháng",
      icon: <Mic size={18} />,
    },
  ];

  return (
    <section
      id="section-7"
      className="bg-neutral-50 py-24 px-6 md:px-12 relative overflow-hidden border-t border-neutral-200"
    >
      <div className="max-w-5xl mx-auto w-full z-10 text-center space-y-12">
        {/* Header - centered, smaller font size */}
        <div className="max-w-xl mx-auto space-y-3">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="font-mono text-[9px] font-bold text-neutral-500 uppercase tracking-widest bg-white border border-neutral-200 px-3 py-1 rounded-full px-2.5 py-0.5">
              CHƯƠNG TRÌNH ĐÀO TẠO
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-2xl sm:text-3xl font-black text-black uppercase tracking-tight"
          >
            Danh Sách Khóa Học Đang Có
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-neutral-500 text-xs font-sans max-w-md mx-auto"
          >
            Lộ trình chia nhỏ tối ưu thành từng Module 3 tháng, giúp người học
            giải quyết dứt điểm rào cản từ gốc đến ngọn.
          </motion.p>
        </div>

        {/* Course Cards Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto text-center">
          {courses.map((course, index) => (
            <motion.div
              key={course.id}
              initial={{ opacity: 0, scale: 0.98, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white border border-neutral-200 p-6 flex flex-col justify-between relative hover:border-black hover:shadow-md transition-all duration-300 rounded-none group"
            >
              <div className="space-y-4 flex flex-col items-center">
                {/* Visual Icon Badge */}
                <div className="w-9 h-9 rounded-none border border-neutral-200 bg-neutral-50 flex items-center justify-center text-black group-hover:bg-black group-hover:text-white transition-all duration-300">
                  {course.icon}
                </div>

                <div className="space-y-1.5 flex flex-col items-center">
                  <span className="font-mono text-[9px] font-bold text-neutral-400 tracking-wider">
                    {course.tag}
                  </span>
                  <h3 className="text-base font-black text-black uppercase tracking-tight group-hover:text-black transition-colors">
                    {course.title}
                  </h3>
                </div>

                <p className="text-[11px] text-neutral-500 font-sans leading-relaxed text-center max-w-[220px]">
                  {course.description}
                </p>

                {/* Micro focus list on card */}
                <div className="pt-2 border-t border-neutral-100 w-full">
                  <ul className="text-[10px] text-neutral-600 space-y-2 font-sans">
                    {course.focus.map((item, i) => (
                      <li
                        key={i}
                        className="flex items-center justify-center gap-1.5 leading-relaxed text-center"
                      >
                        <span className="w-1 h-1 bg-black rounded-none shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Bottom footer badge */}
              <div className="mt-6 pt-4 border-t border-neutral-100">
                <span className="inline-block font-mono text-[9px] font-black text-white bg-black px-2.5 py-1 uppercase tracking-widest leading-none">
                  {course.duration}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Back To Top or Quick CTA pointer */}
        <div className="pt-6">
          <p className="font-mono text-[9px] text-neutral-400 tracking-widest uppercase">
            // HOÀN THIỆN ĐẦU RA 100% GIAO TIẾP TỰ TIN SAU 9 THÁNG
          </p>
        </div>
      </div>
    </section>
  );
}
