import { motion } from "motion/react";
import { CheckCircle, ShieldCheck, Gift, FileText, ChevronRight } from "lucide-react";

export default function Header() {
  return (
    <header className="relative w-full overflow-hidden bg-gradient-to-b from-[#FFFDF9] to-[#F9F6F0] border-b border-[#F0EAE1] pt-8 pb-6 px-4 md:px-8">
      {/* Decorative Warm Accents */}
      <div className="absolute top-0 right-10 w-48 h-48 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -left-10 bottom-0 w-36 h-36 bg-amber-600/5 rounded-full blur-2xl pointer-events-none" />

      <div className="max-w-4xl mx-auto">
        {/* Brand & Badge Section */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left">
          <div className="inline-flex items-center gap-2 mb-2 px-3 py-1 bg-amber-100 text-amber-800 rounded-full text-xs font-semibold tracking-wider uppercase">
            <ShieldCheck size={14} className="text-amber-700" />
            <span>NHB OFFICIAL PREMIUM SERVICE</span>
          </div>
          
          <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight text-gray-900 mt-1">
            NHB 전동 깨그라인더
          </h1>
          <p className="text-amber-700 font-medium text-base md:text-lg mt-1 tracking-tight">
            더 오래, 더 맛있고 완벽하게 사용하는 비법
          </p>
          <div className="text-xs text-gray-500 mt-2 max-w-lg">
            발송 전 정기 점검차 드리는 유용한 꿀팁 안내서입니다. 
            잘못된 사용이나 조립으로 오해하여 반품하시는 불편을 해소하고 최고의 성능을 즐겨보세요!
          </div>
        </div>
      </div>
    </header>
  );
}
