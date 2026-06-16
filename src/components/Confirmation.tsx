import React, { useState } from "react";
import { motion } from "motion/react";
import { Check, ShieldCheck, Copy, Award, AlertCircle, RefreshCw, Send, CheckCircle } from "lucide-react";
import { VerificationData } from "../types";

interface ConfirmationProps {
  onVerificationComplete: (data: VerificationData) => void;
  verificationData: VerificationData | null;
  allStepsRead: boolean;
}

export default function Confirmation({ onVerificationComplete, verificationData, allStepsRead }: ConfirmationProps) {
  // Local form state
  const [buyerName, setBuyerName] = useState("");
  const [buyerPhone, setBuyerPhone] = useState("");
  
  const [check1, setCheck1] = useState(false);
  const [check2, setCheck2] = useState(false);
  const [check3, setCheck3] = useState(false);

  const [isLoading, setIsLoading] = useState(false);
  const [copiedNotification, setCopiedNotification] = useState(false);

  const isFormValid = check1 && check2 && check3 && buyerName.trim() !== "";

  const handleVerifySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isFormValid) return;

    setIsLoading(true);

    setTimeout(() => {
      // Create Certificate Serial
      const randomID = Math.random().toString(36).substring(2, 6).toUpperCase();
      const dateStr = new Date().toISOString().slice(0, 10).replace(/-/g, "");
      const certId = `NHB-${dateStr}-${randomID}`;
      const certTime = new Date().toLocaleString("ko-KR");

      const completedData: VerificationData = {
        buyerName: buyerName.trim(),
        buyerPhone: buyerPhone.trim(),
        isAgreedRoastedSesame: check1,
        isAgreedAssemblyOrder: check2,
        isAgreedTroubleshooting: check3,
        certificateId: certId,
        certifiedAt: certTime
      };

      setIsLoading(false);
      onVerificationComplete(completedData);
    }, 1200);
  };

  const handleCopyText = () => {
    if (!verificationData) return;
    
    const textToCopy = `[NHB 전동 깨그라인더 발송 전 안내 숙지 서약 완료]
----------------------------------------------
■ 구매 고객 성함: ${verificationData.buyerName} 님
■ 연락처 뒷자리: ${verificationData.buyerPhone || "미지정"}
■ 인증 일련번호: ${verificationData.certificateId}
■ 서약 일시: ${verificationData.certifiedAt}
■ 서약 내용:
  - 100% 바삭한 건조 볶은깨 사용 약속 
  - 세척 후 올바른 코어/스프링 결합 방향 숙지 완료
  - 모터 불량이 아닌 수분 뭉침 현상 자가 분배법 숙달
----------------------------------------------
NHB 그라인더를 가볍고 오래 사용하는 마스터 안심 등급 인증서가 정상 기재되었습니다.`;

    navigator.clipboard.writeText(textToCopy).then(() => {
      setCopiedNotification(true);
      setTimeout(() => setCopiedNotification(false), 2000);
    });
  };

  const handleReset = () => {
    setCheck1(false);
    setCheck2(false);
    setCheck3(false);
    setBuyerName("");
    setBuyerPhone("");
    // Notify parent
    onVerificationComplete(null as any);
  };

  return (
    <section id="confirmation-section" className="bg-white rounded-2xl border border-[#EDE7DB] shadow-sm p-4 sm:p-6 md:p-8">
      {verificationData ? (
        /* Majestic Certificate Badge Screen */
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="relative overflow-hidden bg-stone-900 text-white rounded-2xl p-4 sm:p-8 md:p-10 border-2 sm:border-4 border-amber-500 shadow-xl flex flex-col items-center justify-center text-center font-sans"
        >
          {/* Decorative Certificate Background Details */}
          <div className="absolute inset-0 bg-radial-gradient from-amber-900/10 via-stone-900 to-stone-950 opacity-90 pointer-events-none" />
          <div className="absolute -top-24 -left-24 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -right-24 w-80 h-80 bg-amber-600/10 rounded-full blur-3xl pointer-events-none" />

          {/* Golden Crest */}
          <div className="relative z-10 w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-tr from-amber-400 to-yellow-600 text-stone-950 rounded-full flex items-center justify-center shadow-lg shadow-amber-500/20 mb-4 sm:mb-6">
            <Award className="w-10 h-10 sm:w-12 sm:h-12 stroke-[1.5]" />
          </div>

          <p className="relative z-10 text-amber-500 text-[10px] sm:text-xs font-bold tracking-widest uppercase mb-1">
            NHB Certified Customer Care Ribbon
          </p>
          <h2 className="relative z-10 text-lg sm:text-xl md:text-2xl font-black text-white mt-1">
            NHB 전동 깨그라인더 안심 서약서
          </h2>
          
          <div className="relative z-10 h-[1px] w-24 sm:w-32 bg-amber-500/40 my-3 sm:my-4 mx-auto" />

          <div className="relative z-10 text-xs sm:text-sm text-gray-350 max-w-lg leading-relaxed space-y-2">
            <p>
              위 <span className="text-amber-400 font-extrabold">{verificationData.buyerName}</span> 고객님은 NHB 전동 깨그라인더의 올바른 깨 수분 여부 구별 수칙 및 세척 후 세라믹 회전 돌날 축/스프링 결합 요령을 완벽하게 마스터하셨음을 보증합니다.
            </p>
            <p className="text-[11px] sm:text-xs text-stone-400 font-normal">
              이로써 오사용에 따른 고장 착오 및 반복 고장 걱정 없는 명품 홈 드레싱 테이블 환경 수료를 축하드립니다.
            </p>
          </div>

          {/* Certificate Metadata Block */}
          <div className="relative z-10 mt-5 sm:mt-6 bg-stone-800/80 border border-stone-700/60 rounded-xl p-3 sm:p-4 w-full max-w-md text-left text-[11px] sm:text-xs font-mono space-y-2 text-stone-300">
            <div className="flex justify-between border-b border-stone-700/40 pb-1.5">
              <span>발행 고객:</span>
              <span className="text-white font-bold">{verificationData.buyerName} 님</span>
            </div>
            <div className="flex justify-between border-b border-stone-700/40 pb-1.5">
              <span>인증 식별번호:</span>
              <span className="text-amber-400 font-bold">{verificationData.certificateId}</span>
            </div>
            <div className="flex justify-between border-b border-stone-700/40 pb-1.5">
              <span>서약 일시:</span>
              <span className="text-stone-400">{verificationData.certifiedAt}</span>
            </div>
            <div className="flex justify-between">
              <span>인증 발구 단계:</span>
              <span className="text-emerald-400 font-bold flex items-center gap-1">
                <CheckCircle size={12} />
                발송 전 무검수 패스
              </span>
            </div>
          </div>

          {/* Buttons */}
          <div className="relative z-10 mt-6 sm:mt-8 flex flex-col sm:flex-row gap-2.5 sm:gap-3 w-full max-w-sm">
            <button
              onClick={handleCopyText}
              className="flex-1 bg-amber-600 hover:bg-amber-700 text-white font-bold py-2.5 px-4 rounded-xl text-xs transition-all flex items-center justify-center gap-2 shadow-md shadow-amber-600/20 active:scale-95 cursor-pointer"
            >
              <Copy size={14} />
              {copiedNotification ? "복사 성공!" : "서약 성명 복사"}
            </button>
            <button
              onClick={handleReset}
              className="flex-1 bg-stone-800 hover:bg-stone-700 text-stone-300 hover:text-white font-medium py-2.5 px-4 rounded-xl text-xs border border-stone-700 transition-all flex items-center justify-center gap-1 cursor-pointer"
            >
              <RefreshCw size={12} />
              처음부터 다시 보기
            </button>
          </div>

          {/* Mini copy description */}
          <p className="relative z-10 text-[9px] sm:text-[10px] text-stone-400 mt-3 max-w-xs leading-normal">
            복사된 성명 텍스트를 카카오톡 또는 쇼핑몰 CS 센터로 송신해주시면 더욱 신속한 사후 서비스를 보증받으실 수 있습니다.
          </p>

          {/* Simulated Stamp decoration */}
          <div className="absolute right-6 bottom-6 w-16 h-16 border-2 border-amber-600/40 rounded-full flex items-center justify-center text-amber-600/40 font-black text-[9px] rotate-12 uppercase pointer-events-none border-dashed select-none lg:flex sm:hidden">
            NHB APPROVED
          </div>
        </motion.div>
      ) : (
        /* Regular input Pledge Form */
        <div>
          {/* Title */}
          <div className="flex items-start gap-3 sm:gap-4 mb-5 sm:mb-6">
            <div className="p-2.5 sm:p-3 bg-amber-50 text-amber-700 rounded-xl border border-amber-100 shrink-0">
              <ShieldCheck size={20} className="text-amber-600 sm:w-6 sm:h-6" />
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-extrabold text-[#111827] leading-snug">
                ③ 수령 동의 마스터 서약 & 최종 완료서 발행
              </h2>
              <p className="text-xs sm:text-sm text-gray-500 mt-1 leading-relaxed">
                안내 사항을 모두 숙지하셨다면 아래 항목들에 체크하시고 고품격 맞춤형 <strong>NHB 그라인더 안심 마스터 서약서</strong>를 발행받아 주세요.
              </p>
            </div>
          </div>

          {/* Steps-must-be-read-first Warning Banner if they haven't interacted much */}
          {!allStepsRead && (
            <div className="mb-5 sm:mb-6 p-3 bg-amber-50 border border-amber-200 rounded-xl flex items-start gap-2 text-amber-850">
              <AlertCircle size={14} className="text-amber-600 mt-0.5 shrink-0" />
              <div className="text-[11px] sm:text-xs leading-relaxed">
                <span className="font-bold">참고:</span> 위 안내서(볶은깨 자가진단, 조립 시뮬레이터)를 살짝 더 읽고 클릭하신 뒤 진행해 보세요. 훨씬 더 쉽고 믿음직한 그라인더 가이드 교육이 완성됩니다!
              </div>
            </div>
          )}

          <form onSubmit={handleVerifySubmit} className="space-y-5 sm:space-y-6">
            {/* Checklist Promises */}
            <div className="space-y-3 bg-gray-50/50 p-4 sm:p-5 rounded-2xl border border-gray-200">
              <span className="text-[10px] sm:text-[11px] font-extrabold text-[#78350F] tracking-wide block uppercase mb-1">
                NHB 안심 보증 서약 항목
              </span>

              {/* Checkbox 1 */}
              <label className="flex items-start gap-2.5 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={check1}
                  onChange={(e) => setCheck1(e.target.checked)}
                  className="rounded border-gray-300 text-amber-600 focus:ring-amber-500 w-4 h-4 mt-0.5 shrink-0 accent-amber-600"
                />
                <div className="text-xs sm:text-sm text-gray-700 leading-normal">
                  <span className="text-amber-700 font-bold">[필수]</span> 수분이 들었거나 덜 볶여 기름진 눅눅한 깨는 절대로 넣지 않고, 반드시 <strong className="text-amber-950 font-bold">건조한 볶은깨</strong>만 넣겠습니다.
                </div>
              </label>

              {/* Checkbox 2 */}
              <label className="flex items-start gap-2.5 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={check2}
                  onChange={(e) => setCheck2(e.target.checked)}
                  className="rounded border-gray-300 text-amber-600 focus:ring-amber-500 w-4 h-4 mt-0.5 shrink-0 accent-amber-600"
                />
                <div className="text-xs sm:text-sm text-gray-700 leading-normal">
                  <span className="text-amber-700 font-bold">[필수]</span> 세척 조립할 때는 <strong className="text-amber-950 font-bold">스프링 순서</strong>를 빠뜨리거나 <strong className="text-amber-950 font-bold">세라믹 맷돌 방향</strong>을 거꾸로 뒤집는 실수를 하지 않겠습니다.
                </div>
              </label>

              {/* Checkbox 3 */}
              <label className="flex items-start gap-2.5 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={check3}
                  onChange={(e) => setCheck3(e.target.checked)}
                  className="rounded border-gray-300 text-amber-600 focus:ring-amber-500 w-4 h-4 mt-0.5 shrink-0 accent-amber-600"
                />
                <div className="text-xs sm:text-sm text-gray-700 leading-normal">
                  <span className="text-amber-700 font-bold">[필수]</span> 모터가 우웅 소리는 내는데 가루가 안 나오거나 헛돌 때는 무작정 반품하기 전에, <strong className="text-amber-950 font-bold">다이얼 나사를 살짝 풀어서 청소</strong>해 보는 꿀팁을 활용하겠습니다.
                </div>
              </label>
            </div>

            {/* Inputs */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-extrabold text-[#374151] mb-1.5 flex items-center gap-1">
                  기재자 성명 (수령인 성함)
                  <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="예: 홍길동"
                  value={buyerName}
                  onChange={(e) => setBuyerName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 shadow-sm focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 text-xs sm:text-sm placeholder-gray-400 bg-white"
                />
              </div>

              <div>
                <label className="block text-xs font-extrabold text-[#374151] mb-1.5 flex items-center justify-between">
                  <span>휴대폰 뒷자리 혹은 주문번호 (선택)</span>
                </label>
                <input
                  type="text"
                  placeholder="예: 1234 또는 네이버페이 주문구분"
                  value={buyerPhone}
                  onChange={(e) => setBuyerPhone(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 shadow-sm focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 text-xs sm:text-sm placeholder-gray-400 bg-white"
                />
              </div>
            </div>

            {/* Submit Row */}
            <div className="pt-2 text-center flex flex-col items-center">
              <button
                type="submit"
                disabled={!isFormValid || isLoading}
                className={`w-full sm:w-auto min-w-[280px] px-6 py-3.5 rounded-xl text-xs sm:text-sm font-extrabold text-white transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer ${
                  isFormValid && !isLoading
                    ? "bg-amber-600 hover:bg-amber-700 shadow-amber-600/15 active:scale-95"
                    : "bg-gray-300 cursor-not-allowed text-gray-500 shadow-none"
                }`}
              >
                {isLoading ? (
                  <>
                    <RefreshCw size={14} className="animate-spin" />
                    안심 검수 인증서 암호 해독 및 발급 중...
                  </>
                ) : (
                  <>
                    <Send size={14} />
                    동의 완료 및 안심 사용 인증서 생성하기
                  </>
                )}
              </button>
              <p className="text-[9px] sm:text-[10px] text-gray-400 mt-3 leading-normal max-w-md">
                본 기명 동의 여부는 웹 스토리지에 보전되어 차후 불량 교환 접수 및 CS 판단 시 <br />
                정석대로 주의요령을 이수한 스마트 사용 고관여 사용자로 자동 분별되어 유리하고 투명한 혜택을 제공받습니다.
              </p>
            </div>
          </form>
        </div>
      )}
    </section>
  );
}
