"use client";

import { SLIDER_MAX, SLIDER_MIN } from "@/lib/slider-constants";

type SliderCardProps = {
  id: string;
  title: string;
  value: number;
  isMaster?: boolean;
  onChange: (nextValue: number) => void;
  onRelease?: () => void;
  onTitleChange?: (nextTitle: string) => void;
};

const RELEASE_KEYS = new Set([
  "ArrowLeft",
  "ArrowRight",
  "ArrowUp",
  "ArrowDown",
  "Home",
  "End",
  "PageUp",
  "PageDown",
]);

export function SliderCard({
  id,
  title,
  value,
  onChange,
  onRelease,
  onTitleChange,
}: SliderCardProps) {
  const safeValue = Number.isFinite(value) ? Math.min(100, Math.max(0, value)) : 0;
  const sliderProgress = `${safeValue}%`;
  const sliderLeftColor = "#3f3f46";

  return (
    <article className="relative rounded-md bg-transparent p-2">
      <div className="mb-3 flex items-center gap-3">
        {onTitleChange ? (
          <input
            type="text"
            value={title}
            onChange={(event) => onTitleChange(event.currentTarget.value)}
            className="min-w-0 flex-1 rounded border-0 px-2 py-1 text-base font-medium outline-none focus:bg-zinc-100"
          />
        ) : (
          <h3 className="min-w-0 flex-1 truncate text-base font-semibold">{title}</h3>
        )}

        <output htmlFor={id} className="w-16 text-right font-mono text-base font-semibold text-zinc-700">
          {safeValue.toFixed(0)}
        </output>
      </div>

      <div className="pl-2">
        <input
          id={id}
          type="range"
          min={SLIDER_MIN}
          max={SLIDER_MAX}
          value={safeValue}
          style={
            {
              "--slider-color": "#71717a",
              "--slider-progress": sliderProgress,
              "--slider-left-color": sliderLeftColor,
            } as React.CSSProperties
          }
          onChange={(event) => onChange(Number(event.currentTarget.value))}
          onPointerUp={() => onRelease?.()}
          onMouseUp={() => onRelease?.()}
          onTouchEnd={() => onRelease?.()}
          onBlur={() => onRelease?.()}
          onKeyUp={(event) => {
            if (RELEASE_KEYS.has(event.key)) {
              onRelease?.();
            }
          }}
          className="slider-input-clean w-full"
        />
      </div>
    </article>
  );
}
