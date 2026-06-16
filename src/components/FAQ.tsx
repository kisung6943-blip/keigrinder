import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { HelpCircle, ChevronDown, CheckCircle2, AlertOctagon, HelpCircleIcon, Zap, Sparkles } from "lucide-react";
import { FAQItem } from "../types";

interface FAQProps {
  onPassedFAQ: () => void;
  hasPassedFAQ: boolean;
}

export default function FAQ({ onPassedFAQ, hasPassedFAQ }: FAQProps) {
  const [openId, setOpenId] = useState<string | null>(null);

  const faqList: FAQItem[] = [
    {
      id: "err_no_output",
      question: "모터는 돌고 있는데 깨가 아래로 아예 나오지 않습니다.",
      symptom: "위이잉 기계 회전음은 매우 우렁찬데 하단 배출구에서 가루나 통깨가 단 한 알도 떨어지지 않는 상태",
      answer: "높은 비율로 ① 눅눅해진 깨가 내부 맷돌 틈새에 습기 때문에 찰싹 달라붙어 가로막았거나, ② 세척 후 조립 시 세라믹 날을 거꾸로(뒤집어서) 뒤집어 체결하여 날이 맞물리지 못하는 오조립 상황입니다.",
      solutionSteps: [
        "하단 굵기 조절 다이얼을 시계 반대방향(왼쪽)으로 풀고 세라믹 돌날과 은색 스프링을 빼내어 분해하세요.",
        "세라믹 돌에 끈적하게 가루가 눌러붙었다면 제공된 미세 솔이나 칫솔로 깨끗이 털어내고 바짝 말려줍니다.",
        "세라믹 날의 주름진 넓은 원형 면이 반드시 외부(바닥 아랫방향)를 바라보고 뾰족한 면이 위를 보게 끼우는 지 재조성합니다.",
        "수분이 덜 빠진 깨는 밀폐용기에 담았더라도 프라이팬에 가볍게 20초간 볶아 식한 후 사용해 보세요."
      ],
      visualWarning: "주의: 세라믹 돌구조가 거꾸로 들어가면 내부 축만 회전할 뿐 갈아주는 원심 작용이 불법적으로 원천 차단됩니다."
    },
    {
      id: "err_sudden_stop",
      question: "작동 중에 갑자기 툭 멈추더니 영영 조용해집니다.",
      symptom: "버튼을 눌러도 불만 깜빡이고 모터도 기동하지 않으며 그대로 스르륵 멈춰버린 증상",
      answer: "이것은 ① 충전 잔량이 떨어졌거나 ② 건조하다가 가끔 껴드는 돌멩이/딱딱한 불기운 덩어리가 맷돌 세라믹 이빨 틈새에 단단히 끼어 모터 과부하 차단 안전장치가 발동한 안전 모드 상태입니다.",
      solutionSteps: [
        "그라인더에 기본 C타입 케이블을 연결하여 빨간 충전 표시등이 들어오는지 2분 정도 놔둬보세요.",
        "두꺼운 불순물이 이빨 사이에 낀 우려가 크다면 조절 수동 다이얼 나사를 반시계방향으로 4~5바퀴 풍성하게 풀어줍니다.",
        "본품을 아래로 향하고 가볍게 좌우로 탁탁 흔들어 상호 틈을 비워주면 고착 불순물이 우수수 빠집니다.",
        "다이얼을 적당히 시계방향으로 조인 후 기동 버튼을 누르면 새것처럼 시원하게 공회전하며 도정 작용이 작동됩니다."
      ],
      visualWarning: "조언: 무리하게 드라이버 등으로 우겨 넣으며 쑤시면 세라믹 전동 축 고착 회손이 발생할 우려가 있습니다."
    },
    {
      id: "err_leakage",
      question: "깨가 갈리지 않고 통깨 그대로 아래로 와르르 다 쏟아져 내립니다.",
      symptom: "갈림 현상이 전혀 이룩되지 않고 그대로 투명하게 중력에 의해 통알곡이 줄줄 유실 상태",
      answer: "이 경우는 세척 조립하며 ① 완축용 스프링(탄성 받침)을 싱크대에 빠트려 잃어버렸거나, ② 굵기 조절 볼트 마개를 아예 극도로 많이 풀어서 칼날 유격 틈 폭이 허허벌판 수준으로 넓어진 상태입니다.",
      solutionSteps: [
        "조절 너트를 안전하게 풀어내어 세라믹날 바로 뒷축 한가운데에 장력 스프링이 박혀있는지 확인하세요.",
        "스프링이 누락되면 그라인더 날 유격 지지가 안 되어 깨진 알갱이가 아닌 수평 틈새로 통깨가 그대로 낙하하게 됩니다.",
        "스프링 조립을 확인한 다음 조절 다이얼 볼트를 시계방향(오른쪽)으로 3~4바퀴 탄탄히 돌려 멧돌을 알맞게 좁혀줍니다."
      ],
      visualWarning: "팁: 스프링 분실 시 시중 철물 부속 및 고객센터를 통해 스프링 단품을 급히 공급받아 조치할 수 있습니다."
    }
  ];

  const handleToggle = (id: string) => {
    if (openId === id) {
      setOpenId(null);
    } else {
      setOpenId(id);
      onPassedFAQ(); // Notification that customer viewed questions
    }
  };

  return (
    <section id="faq-section" className="bg-white rounded-2xl border border-[#EDE7DB] shadow-sm p-6 md:p-8">
      {/* Title block */}
      <div className="flex items-start gap-4 mb-6">
        <div className="p-3 bg-amber-50 text-amber-700 rounded-xl border border-amber-100 shrink-0">
          <HelpCircleIcon size={24} className="text-amber-600" />
        </div>
        <div>
          <h2 className="text-xl font-extrabold text-[#111827] flex items-center gap-2">
            ③ 오작동/고장 의심시 스마트 자가해결 가이드
          </h2>
          <p className="text-sm text-gray-500 mt-1 leading-relaxed">
            반품 접수를 하시기 전에 아래에서 해당되는 증상을 클릭해 주세요. <strong>99% 기기 고장이 아닌 30초 간단 확인</strong>으로 자가 해결되어 반품하고 오랫동안 기다리시는 번거로움을 피할 수 있습니다!
          </p>
        </div>
      </div>

      {/* Accordion FAQ Area */}
      <div className="space-y-4">
        {faqList.map((item) => {
          const isOpen = openId === item.id;
          return (
            <div 
              key={item.id} 
              className={`rounded-xl border transition-all overflow-hidden ${
                isOpen 
                  ? "bg-amber-50/20 border-amber-300 shadow-sm" 
                  : "bg-gray-50/50 border-gray-200 hover:border-gray-300"
              }`}
            >
              <button
                onClick={() => handleToggle(item.id)}
                className="w-full text-left p-4 md:p-5 flex items-center justify-between gap-4 focus:outline-none"
              >
                <div className="flex-1">
                  <div className="text-[11px] font-bold text-amber-800 flex items-center gap-1.5 mb-1 bg-amber-100/50 px-2 py-0.5 rounded-full w-fit">
                    <Zap size={10} />
                    자가 정비 대책
                  </div>
                  <h3 className="text-sm md:text-base font-extrabold text-gray-900 leading-snug">
                    {item.question}
                  </h3>
                  <p className="text-xs text-rose-500 font-medium mt-1">
                    [증상 설명] {item.symptom}
                  </p>
                </div>
                <motion.div
                  animate={{ rotate: isOpen ? 180 : 0 }}
                  transition={{ duration: 0.2 }}
                  className="text-gray-400 shrink-0"
                >
                  <ChevronDown size={20} />
                </motion.div>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25, ease: "easeInOut" }}
                  >
                    <div className="p-4 md:p-5 pt-0 border-t border-[#EDE7DB] text-xs leading-relaxed text-gray-700 bg-white">
                      
                      {/* Reason paragraph */}
                      <p className="mb-4 text-xs font-semibold text-gray-900 bg-stone-100 p-3 rounded-lg border-l-4 border-amber-500">
                        📌 <strong>발생 원인 분석:</strong> {item.answer}
                      </p>

                      {/* Step by step solve list */}
                      <div className="mb-4">
                        <span className="text-[11px] font-bold text-amber-800 block mb-2">⭐ 즉시 해결하는 30초 대책 절차:</span>
                        <ol className="space-y-2">
                          {item.solutionSteps.map((step, idx) => (
                            <li key={idx} className="flex items-start gap-2 text-gray-600">
                              <span className="w-4 h-4 rounded-full bg-amber-100 text-amber-800 flex items-center justify-center font-bold text-[10px] shrink-0 mt-0.5">
                                {idx + 1}
                              </span>
                              <span className="text-xs">{step}</span>
                            </li>
                          ))}
                        </ol>
                      </div>

                      {/* Warn Banner */}
                      {item.visualWarning && (
                        <div className="p-2.5 bg-rose-50 text-rose-800 rounded-lg border border-rose-100 text-[11px] flex items-center gap-1.5">
                          <AlertOctagon size={13} className="text-rose-600 shrink-0" />
                          <span>{item.visualWarning}</span>
                        </div>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>

      {/* FAQ Guide completion flag */}
      {hasPassedFAQ && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mt-4 flex items-center gap-1.5 text-xs text-emerald-800 bg-emerald-100/50 py-1.5 px-3 rounded-lg border border-emerald-200/50"
        >
          <span className="font-extrabold text-emerald-700">✔ 심층 복습 완료</span>
          <span>혹시 고장이 아닐까 마음 고생하시는 일 없이 현장을 즉석에서 컨트롤할 수 있게 되었습니다!</span>
        </motion.div>
      )}
    </section>
  );
}
