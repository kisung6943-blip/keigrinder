import { useState, useEffect } from "react";
import { Wrench } from "lucide-react";

interface AssemblyGuideProps {
  onPassedAssembly: () => void;
  hasPassedAssembly: boolean;
}

export default function AssemblyGuide({ onPassedAssembly, hasPassedAssembly }: AssemblyGuideProps) {
  // Load initial YouTube ID from URL query parameters (?v=... or ?video=...), then localStorage, then default
  const [youtubeId, setYoutubeId] = useState(() => {
    const params = new URLSearchParams(typeof window !== "undefined" ? window.location.search : "");
    const queryV = params.get("v") || params.get("video");
    if (queryV) return queryV;
    
    try {
      const stored = localStorage.getItem("nhb_youtube_id_v2");
      if (stored) return stored;
    } catch (e) {
      console.error(e);
    }
    return "HxMv2_1J84Q"; // Set default video ID
  });

  const [youtubeInput, setYoutubeInput] = useState(() => {
    const params = new URLSearchParams(typeof window !== "undefined" ? window.location.search : "");
    const queryV = params.get("v") || params.get("video");
    if (queryV) return `https://www.youtube.com/watch?v=${queryV}`;

    try {
      const stored = localStorage.getItem("nhb_youtube_id_v2");
      if (stored) return `https://www.youtube.com/watch?v=${stored}`;
    } catch (e) {
      console.error(e);
    }
    return "https://www.youtube.com/watch?v=HxMv2_1J84Q";
  });

  // Show editor only if URL query parameter has ?edit=true or ?admin=true
  const [showEditor, setShowEditor] = useState(() => {
    const params = new URLSearchParams(typeof window !== "undefined" ? window.location.search : "");
    return params.get("edit") === "true" || params.get("admin") === "true";
  });

  // Trigger onPassedAssembly automatically on component mount
  useEffect(() => {
    onPassedAssembly();
  }, [onPassedAssembly]);

  const handleYoutubeInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setYoutubeInput(val);
    
    // Parse YouTube ID from various YouTube URL formats
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
    const match = val.match(regExp);
    const id = (match && match[2].length === 11) ? match[2] : val.trim();
    
    setYoutubeId(id);
    try {
      localStorage.setItem("nhb_youtube_id_v2", id);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <section id="assembly-guide" className="bg-white rounded-2xl border border-[#EDE7DB] shadow-sm p-4 sm:p-6 md:p-8">
      {/* Title */}
      <div className="flex flex-col gap-4 mb-5 sm:mb-6">
        <div className="flex items-start gap-3 sm:gap-4">
          <div className="p-2.5 sm:p-3 bg-amber-50 text-amber-700 rounded-xl border border-amber-100 shrink-0">
            <Wrench size={20} className="text-amber-600 sm:w-6 sm:h-6" />
          </div>
          <div className="flex-1">
            <h2 className="text-lg sm:text-xl font-extrabold text-[#111827] leading-snug">
              ② 세척 후 올바른 조립 순서
            </h2>
          </div>
        </div>
      </div>

      {/* Embedded Video Guide */}
      <div className="mb-2 max-w-2xl mx-auto border border-gray-200 bg-gray-50 rounded-2xl p-3 sm:p-4 overflow-hidden">
        <div className="mb-3 flex justify-between items-center">
          <span className="text-xs font-bold text-gray-700 flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
            세척 후 조립방법 영상 가이드
          </span>
        </div>

        <div className="relative aspect-video bg-black rounded-xl overflow-hidden shadow-inner border border-gray-300 flex flex-col">
          <iframe
            title="Google Assembly Video"
            src={`https://www.youtube.com/embed/${youtubeId}?autoplay=0&hl=ko&cc_lang_pref=ko`}
            className="w-full h-full border-0 absolute"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      </div>

      {/* Video Link Editor Panel - Hidden for customers, shown via URL query ?edit=true or ?admin=true */}
      {showEditor && (
        <div className="mt-5 p-4 bg-[#FAF7F2] rounded-xl border border-[#EDE7DB] flex flex-col gap-2.5">
          <label className="text-xs font-bold text-amber-900 flex items-center gap-1.5">
            🎬 [관리자 모드] 유튜브 가이드 영상 설정 (링크 또는 ID 입력)
          </label>
          <div className="flex gap-2">
            <input 
              type="text" 
              placeholder="유튜브 주소(예: https://www.youtube.com/watch?v=...) 또는 ID 입력"
              value={youtubeInput}
              onChange={handleYoutubeInputChange}
              className="flex-1 px-3 py-2 bg-white border border-gray-300 rounded-lg text-xs focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 text-gray-800 placeholder-gray-400"
            />
          </div>
          <p className="text-[10px] text-amber-800/80 leading-normal">
            * 주소를 입력하시면 자동으로 영상 ID를 추출하여 위에 동영상이 출력됩니다.<br />
            * 고객 전송용 링크 생성 시 URL 끝에 <code className="bg-amber-100 px-1 rounded font-mono">?v=유튜브ID</code>를 붙이면 해당 영상이 재생됩니다.
          </p>
        </div>
      )}
    </section>
  );
}
