/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ChevronUp, Award, Compass, MessageSquareCode } from "lucide-react";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-black text-white border-t border-neutral-900 py-16 px-6 relative overflow-hidden">
      <div className="max-w-6xl mx-auto relative z-10 w-full space-y-12">
        
        {/* Top bar with back-to-top button */}
        <div className="flex flex-col sm:flex-row items-center justify-between border-b border-neutral-900 pb-10 gap-6">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-neutral-900 rounded-none border border-neutral-800 text-white">
              <Compass size={18} />
            </div>
            <div>
              <h4 className="font-extrabold text-lg tracking-tight text-white">
                Tiếng Anh 9 Tháng
              </h4>
              <p className="text-[11px] text-zinc-500 font-mono tracking-widest uppercase">
                TẬP TRUNG GIAO TIẾP & PHẢN XẠ PHÁT ÂM
              </p>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <button
              onClick={scrollToTop}
              className="group flex items-center gap-2 hover:text-white border border-neutral-800 hover:border-white px-4 py-2 rounded-none bg-neutral-900 font-sans text-xs font-bold cursor-pointer transition-all duration-300 uppercase tracking-widest"
            >
              <span>Về đầu trang</span>
              <ChevronUp 
                size={14} 
                className="group-hover:-translate-y-0.5 transition-transform duration-300 text-neutral-400 group-hover:text-white" 
              />
            </button>
          </div>
        </div>

        {/* Informative description blocks without side lists & menu links */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="space-y-4">
            <h5 className="font-mono text-xs text-zinc-500 uppercase tracking-widest">// KHÓA HỌC ĐẶC BIỆT</h5>
            <p className="text-zinc-400 text-sm leading-relaxed max-w-lg">
              Thiết kế dành riêng cho Developers, Designers và nhân sự Công nghệ bị rào cản giao tiếp kinh niên sau nhiều năm miệt mài học từ vựng nhưng chưa tìm lại được sự tự tin diễn đạt.
            </p>
            <div className="flex items-center gap-2 text-zinc-300 text-xs font-semibold">
              <Award size={14} />
              <span>Chương trình phát triển phản xạ tự động đặc quyền</span>
            </div>
          </div>

          <div className="space-y-4">
            <h5 className="font-mono text-xs text-zinc-500 uppercase tracking-widest">// CƠ SỞ LIÊN HỆ</h5>
            <p className="text-zinc-400 text-sm leading-relaxed max-w-md">
              Có câu hỏi hoặc muốn bắt đầu tùy biến lộ trình học cho cá nhân hay đội ngũ doanh nghiệp của bạn?
            </p>
            <div className="pt-2">
              <a 
                href="mailto:contact@tienganh9thang.vn" 
                className="inline-flex items-center gap-2 text-white font-bold text-sm hover:underline underline-offset-4 transition-all"
              >
                <MessageSquareCode size={15} className="text-white shrink-0" />
                <span>contact@tienganh9thang.vn</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom copyright notice with absolutely no secondary menu links */}
        <div className="border-t border-neutral-950 pt-8 mt-12">
          <p className="text-[11px] text-zinc-600 font-sans">
            © {new Date().getFullYear()} Tiếng Anh 9 Tháng. Đã bảo lưu mọi quyền.
          </p>
        </div>

      </div>
    </footer>
  );
}
