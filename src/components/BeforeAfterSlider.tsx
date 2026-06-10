import React, { useState, useRef, useEffect, useCallback } from "react";
import { MoveHorizontal } from "lucide-react";
import { SliderItem } from "../types";

interface BeforeAfterSliderProps {
  item: SliderItem;
  key?: React.Key;
}

export default function BeforeAfterSlider({ item }: BeforeAfterSliderProps) {
  const [sliderPosition, setSliderPosition] = useState<number>(50);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleUpdatePosition = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const position = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(position);
  }, []);

  const handleTouchMove = useCallback((e: TouchEvent) => {
    if (e.touches.length > 0) {
      handleUpdatePosition(e.touches[0].clientX);
    }
  }, [handleUpdatePosition]);

  const handleMouseMove = useCallback((e: MouseEvent) => {
    handleUpdatePosition(e.clientX);
  }, [handleUpdatePosition]);

  const handleMouseUp = useCallback(() => {
    setIsDragging(false);
  }, []);

  useEffect(() => {
    if (isDragging) {
      window.addEventListener("mousemove", handleMouseMove);
      window.addEventListener("mouseup", handleMouseUp);
      window.addEventListener("touchmove", handleTouchMove, { passive: true });
      window.addEventListener("touchend", handleMouseUp);
    }

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("touchend", handleMouseUp);
    };
  }, [isDragging, handleMouseMove, handleMouseUp, handleTouchMove]);

  const startDragging = (clientX: number) => {
    setIsDragging(true);
    handleUpdatePosition(clientX);
  };

  return (
    <div id={`slider-card-${item.id}`} className="group relative overflow-hidden rounded-xl border border-slate-100 bg-white p-2 shadow-xs transition-shadow duration-300 hover:shadow-md">
      <div 
        ref={containerRef}
        className="relative aspect-video w-full overflow-hidden rounded-lg cursor-ew-resize select-none bg-slate-100"
        onMouseDown={(e) => {
          if (e.button === 0) { // Left click only
            startDragging(e.clientX);
          }
        }}
        onTouchStart={(e) => {
          startDragging(e.touches[0].clientX);
        }}
      >
        {/* AFTER Image (Always in Background) */}
        <img 
          src={item.afterImg} 
          alt={`${item.title} clean after`}
          className="absolute inset-0 h-full w-full object-cover select-none pointer-events-none brightness-[1.06] contrast-[1.04] saturate-[1.12]"
          draggable="false"
        />
        <div className="absolute top-3 right-3 z-10 rounded-lg bg-emerald-600/95 backdrop-blur-md px-2.5 py-1 text-[11px] font-extrabold tracking-widest text-white uppercase shadow-sm border border-white/10">
          {item.afterLabel || "AFTER"}
        </div>

        {/* BEFORE Image (Clipped Overlay) */}
        <div 
          className="absolute inset-0 h-full w-full select-none pointer-events-none"
          style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
        >
          <img 
            src={item.beforeImg} 
            alt={`${item.title} dirty before`}
            className="absolute inset-0 h-full w-full object-cover brightness-[0.8] contrast-[0.9] saturate-[0.8] sepia-[0.12]"
            draggable="false"
          />
        </div>
        <div 
          className="absolute top-3 left-3 z-10 rounded bg-slate-900/90 backdrop-blur-xs px-2.5 py-1 text-[11px] font-bold tracking-widest text-white uppercase shadow-xs"
          style={{ opacity: sliderPosition > 10 ? 1 : 0, transition: 'opacity 0.2s' }}
        >
          {item.beforeLabel || "BEFORE"}
        </div>

        {/* Thick elegant separating line */}
        <div 
          className="absolute top-0 bottom-0 w-1 bg-white/90 cursor-ew-resize transition-all"
          style={{ left: `${sliderPosition}%`, transform: "translateX(-2px)" }}
        >
          {/* Pulsing visual handle indicator */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full border-2 border-white bg-sky-500 text-white shadow-lg slider-handle-glow transition-transform duration-250 group-hover:scale-110 active:scale-95">
            <MoveHorizontal className="h-4 w-4" />
          </div>
        </div>

        {/* Assistive Instructions Hint shown on hover */}
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-3 text-center opacity-0 transition-opacity duration-300 group-hover:opacity-100 pointer-events-none">
          <p className="text-xs text-white/90 font-medium">Drag the slider to see the difference</p>
        </div>
      </div>

      <div className="mt-3 px-1 pb-1">
        <span className="text-[10px] uppercase tracking-wider font-extrabold text-sky-600 bg-sky-50 px-2 py-0.5 rounded-full inline-block mb-1">
          {item.category}
        </span>
        <h4 className="font-display font-bold text-slate-800 text-base leading-tight">
          {item.title}
        </h4>
        {item.description && (
          <p className="mt-1 text-xs text-slate-500 line-clamp-1">
            {item.description}
          </p>
        )}
      </div>
    </div>
  );
}
