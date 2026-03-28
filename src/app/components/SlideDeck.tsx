import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { getVisual } from "./AttackVisual";

interface Slide {
  id: number;
  title: string;
  icon: string;
  color: string;
  content: string;
  visual?: string;
  code?: string;
  points?: string[];
}

interface SlideDeckProps {
  slides: Slide[];
  title: string;
}

export function SlideDeck({ slides, title }: SlideDeckProps) {
  const [current, setCurrent] = useState(0);
  const slide = slides[current];

  const goNext = () => setCurrent((c) => Math.min(slides.length - 1, c + 1));
  const goPrev = () => setCurrent((c) => Math.max(0, c - 1));

  return (
    <div className="w-full max-w-3xl mx-auto">
      <h2 className="text-2xl font-bold text-white mb-6">{title}</h2>

      <div
        key={current}
        className="bg-white/5 rounded-2xl border border-white/10 overflow-hidden animate-[slideIn_0.4s_ease]"
      >
        <div className="p-7 pb-0 flex items-center gap-4">
          <span className="text-4xl">{slide.icon}</span>
          <div>
            <h3 className="text-xl font-bold mb-1" style={{ color: slide.color }}>
              {slide.title}
            </h3>
            <span className="text-xs text-white/35">
              Slide {current + 1} of {slides.length}
            </span>
          </div>
        </div>

        {slide.visual && (
          <div className="px-7 pt-5">
            {getVisual(slide.visual)}
          </div>
        )}

        <div className="p-7">
          <p className="text-white/75 leading-relaxed text-sm mb-4">
            {slide.content}
          </p>

          {slide.code && (
            <pre className="bg-black/35 rounded-xl p-4 text-xs overflow-x-auto text-green-400 border border-green-500/20 mb-4">
              <code>{slide.code}</code>
            </pre>
          )}

          {slide.points && (
            <div className="grid grid-cols-2 gap-2">
              {slide.points.map((p, i) => (
                <div
                  key={i}
                  className="flex items-center gap-2 bg-white/5 rounded-lg px-3 py-2"
                >
                  <span
                    className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                    style={{ backgroundColor: slide.color }}
                  />
                  <span className="text-sm text-white/70">{p}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="px-7 pb-6 pt-4 flex items-center justify-between border-t border-white/10">
          <button
            onClick={goPrev}
            disabled={current === 0}
            className="flex items-center gap-2 px-5 py-2 rounded-lg bg-white/10 text-white disabled:opacity-30 disabled:cursor-not-allowed hover:bg-white/15 transition-all text-sm font-semibold"
          >
            <ChevronLeft className="w-4 h-4" />
            Prev
          </button>

          <div className="flex gap-2">
            {slides.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className="h-2 rounded transition-all"
                style={{
                  width: i === current ? '24px' : '8px',
                  backgroundColor: i === current ? slide.color : 'rgba(255,255,255,0.2)',
                }}
              />
            ))}
          </div>

          <button
            onClick={goNext}
            disabled={current === slides.length - 1}
            className="flex items-center gap-2 px-5 py-2 rounded-lg text-white disabled:opacity-30 disabled:cursor-not-allowed transition-all text-sm font-semibold"
            style={{
              backgroundColor: current === slides.length - 1 ? 'rgba(255,255,255,0.1)' : slide.color + 'cc',
            }}
          >
            Next
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      <style>{`
        @keyframes slideIn {
          from { opacity: 0; transform: translateX(30px); }
          to { opacity: 1; transform: translateX(0); }
        }
      `}</style>
    </div>
  );
}
