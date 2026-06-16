import { useEffect } from "react";
import { Check, X, FlameKindling } from "lucide-react";

interface SesameGuideProps {
  onPassedInspection: () => void;
  hasPassedInspection: boolean;
}

export default function SesameGuide({ onPassedInspection, hasPassedInspection }: SesameGuideProps) {
  // Trigger onPassedInspection automatically on component mount
  useEffect(() => {
    onPassedInspection();
  }, [onPassedInspection]);

  return (
    <section id="sesame-guide" className="bg-white rounded-2xl border border-[#EDE7DB] shadow-sm p-4 sm:p-6 md:p-8">
      {/* Title block */}
      <div className="flex items-start gap-3 sm:gap-4 mb-5 sm:mb-6">
        <div className="p-2.5 sm:p-3 bg-amber-50 text-amber-700 rounded-xl border border-amber-100 shrink-0">
          <FlameKindling size={20} className="text-amber-600 sm:w-6 sm:h-6" />
        </div>
        <div>
          <h2 className="text-lg sm:text-xl font-extrabold text-[#111827] leading-snug">
            ① 핵심 주의사항: 반드시 <span className="text-amber-600 underline decoration-amber-300">볶은깨</span>를 사용해주세요!
          </h2>
          <p className="text-xs sm:text-sm text-gray-500 mt-1 leading-relaxed">
            전동 깨그라인더는 칼날로 써는 기계가 아닌, 맷돌처럼 미세하게 갈아내는 정밀 회전 세라믹 코어 기기입니다. 습기나 유분이 많은 재료를 회전 코어에 넣으면 엉겨 붙어 모터가 작동함에도 깨가 일절 갈려 나오지 않는 현상이 발생하게 됩니다.
          </p>
        </div>
      </div>

      {/* Allowed / Blocked Status Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
        {/* Available - OK */}
        <div className="bg-emerald-50/50 border border-emerald-100 rounded-2xl p-4 sm:p-5 flex flex-col justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="p-1 bg-emerald-100 text-emerald-800 rounded-lg">
                <Check size={14} className="sm:w-4 sm:h-4" />
              </span>
              <h3 className="text-sm sm:text-base font-bold text-emerald-950">사용이 가능한 깨</h3>
            </div>
            
            <ul className="space-y-2">
              <li className="flex items-start gap-1.5 text-xs text-gray-600">
                <span className="text-emerald-600 font-bold mt-0.5 shrink-0">✔</span>
                <span><strong>수분이 완전히 건조된 시판 볶은깨</strong> (바삭바삭 소리 납니다)</span>
              </li>
              <li className="flex items-start gap-1.5 text-xs text-gray-600">
                <span className="text-emerald-600 font-bold mt-0.5 shrink-0">✔</span>
                <span>집에서 직접 볶은 후 열기를 충분히 빼고, <strong>습기가 차기 전에 밀봉한 단단한 깨</strong></span>
              </li>
              <li className="flex items-start gap-1.5 text-xs text-gray-600">
                <span className="text-emerald-600 font-bold mt-0.5 shrink-0">✔</span>
                <span>수분감이 만져지지 않는 알갱이가 균일한 흑임자/참깨 계열</span>
              </li>
            </ul>
          </div>

          <div className="p-3 bg-white rounded-xl border border-emerald-250/60 text-xs text-emerald-800 leading-relaxed">
            💡 <strong>꿀팁:</strong> 밀폐용기에서 보관 중이던 깨라도 수분을 일부 머금었다면 프라이팬에 한번 가볍게 덖어서 식혀 넣어주시면 속이 뻥 뚫릴 정도로 시원하게 잘 갈려 나옵니다.
          </div>
        </div>

        {/* Cannot Use - NOT OK */}
        <div className="bg-rose-50/50 border border-rose-100 rounded-2xl p-4 sm:p-5 flex flex-col justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="p-1 bg-rose-100 text-rose-800 rounded-lg">
                <X size={14} className="sm:w-4 sm:h-4" />
              </span>
              <h3 className="text-sm sm:text-base font-bold text-rose-950">절대 사용이 불가능한 상태</h3>
            </div>

            <ul className="space-y-2">
              <li className="flex items-start gap-1.5 text-xs text-gray-600">
                <span className="text-rose-500 font-bold mt-0.5 shrink-0 font-sans">✕</span>
                <span><strong>젖은 깨, 물기 있는 가공 깨</strong> (세라믹 틈새에 고착되어 굳어버립니다)</span>
              </li>
              <li className="flex items-start gap-1.5 text-xs text-gray-600">
                <span className="text-rose-500 font-bold mt-0.5 shrink-0 font-sans">✕</span>
                <span><strong>습기를 먹어 눅눅해서 손톱에 달라붙는 고춧가루/깨</strong></span>
              </li>
              <li className="flex items-start gap-1.5 text-xs text-gray-600">
                <span className="text-rose-500 font-bold mt-0.5 shrink-0 font-sans">✕</span>
                <span><strong>덜 볶은 생참깨, 참기름 등 기름기가 흥건히 표면에 나타나는 깨</strong></span>
              </li>
            </ul>
          </div>

          <div className="p-3 bg-white rounded-xl border border-rose-250/60 text-xs text-rose-800 leading-relaxed">
            ⚠️ <strong>오해 방지:</strong> 수분/유분이 뭉쳐서 안 갈리는 상태는 모터 불량이 아닙니다! 하단 고정 너트를 풀고 세라믹 돌을 세척/건조하면 100% 정상 작동됩니다.
          </div>
        </div>
      </div>
    </section>
  );
}
