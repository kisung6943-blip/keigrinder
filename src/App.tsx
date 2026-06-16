import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  ShieldCheck, HelpCircle, AlertCircle, ShoppingBag, 
  Sparkles, Award, Lock, BookOpen, AlertTriangle, ArrowRight, Heart
} from "lucide-react";

import Header from "./components/Header";
import SesameGuide from "./components/SesameGuide";
import AssemblyGuide from "./components/AssemblyGuide";

export default function App() {
  // Interaction states for tracking progress
  const [hasPassedInspection, setHasPassedInspection] = useState(false);
  const [hasPassedAssembly, setHasPassedAssembly] = useState(false);

  const handlePassedInspection = () => {
    setHasPassedInspection(true);
  };

  const handlePassedAssembly = () => {
    setHasPassedAssembly(true);
  };

  return (
    <div id="app-container" className="min-h-screen bg-[#FDFBF7] text-gray-800 selection:bg-amber-100 selection:text-amber-905 flex flex-col">
      
      {/* Upper Status Header */}
      <Header />

      {/* Main Container Core */}
      <main className="flex-grow max-w-4xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6 sm:space-y-8">
        
        {/* Welcome Banner */}
        <div className="bg-amber-50 rounded-2xl p-4 sm:p-6 border border-amber-200/50 flex flex-col sm:flex-row shadow-sm gap-4 items-center">
          <div className="w-12 h-12 rounded-full bg-amber-100 flex items-center justify-center text-amber-700 shrink-0 border border-amber-200">
            <ShoppingBag size={20} className="text-amber-600" />
          </div>
          <div className="text-center sm:text-left">
            <h2 className="text-sm sm:text-base font-extrabold text-[#78350F] flex items-center justify-center sm:justify-start gap-1.5 flex-wrap">
              <span>NHB 전동 깨그라인더를 발송하기 전 드리는 편지</span>
              <span className="text-[10px] font-bold bg-amber-200 text-amber-800 px-1.5 py-0.5 rounded-full uppercase">Notice</span>
            </h2>
            <p className="text-xs text-amber-800/90 leading-relaxed mt-1.5">
              안녕하세요! NHB 프리미엄 고객 가이드팀입니다. 저희 전동 그라인더는 우수한 모터 파워와 인체공학적 조작성으로 많은 애정을 받고 있습니다. 다만 물기가 머금어진 깨를 갈거나 세척 후 조립을 혼동하여 “고장”으로 오인하시고 교환/반품을 하시는 사례가 왕왕 보고되고 있습니다. 사용시 참고하시면 불편함이 없사오니 아래내용 숙지 부탁드립니다
            </p>
          </div>
        </div>

        {/* SECTION 1: sesame moisture guide */}
        <SesameGuide 
          onPassedInspection={handlePassedInspection} 
          hasPassedInspection={hasPassedInspection} 
        />

        {/* SECTION 2: washing and assembly video & sim */}
        <AssemblyGuide 
          onPassedAssembly={handlePassedAssembly} 
          hasPassedAssembly={hasPassedAssembly} 
        />

        {/* Safety standards pledge badge float anchor */}
        <div className="p-4 bg-gray-100 rounded-xl border border-gray-200 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-500 gap-3">
          <span className="flex items-center gap-1.5 text-gray-600 font-medium text-center sm:text-left">
            <Lock size={12} className="text-gray-400 shrink-0" />
            고객 정보 보안서: 본 동의 기록은 고객님의 브라우저 로컬 안전 스토리지에만 저장됩니다.
          </span>
          <span className="text-[10px] text-gray-400 font-mono">
            NHB Quality Assurance Framework v2.1
          </span>
        </div>

      </main>

      {/* Brand Footer */}
      <footer className="bg-stone-900 text-stone-400 text-xs py-8 border-t border-stone-850 px-4 mt-12 text-center space-y-2">
        <p className="font-extrabold text-stone-300 tracking-wider">
          NHB 전동 주방 가전 사업 부서 일동
        </p>
        <p className="text-[11px] opacity-75 max-w-md mx-auto leading-relaxed">
          NHB는 지속가능한 주방 가치와 불필요한 물류 탄소 배출 절감을 실천하고 있습니다. <br />
          정확한 사용법 숙지는 자원 낭비 방지와 더 큰 식탁의 향기로 보답합니다.
        </p>
        <div className="flex items-center justify-center gap-1 text-[10px] text-stone-550 pt-3 border-t border-stone-800">
          <span>© 2026 NHB Inc. All Rights Reserved. Cooperator Service Draft.</span>
          <Heart size={10} className="text-red-600 shrink-0 fill-red-600" />
        </div>
      </footer>

    </div>
  );
}
