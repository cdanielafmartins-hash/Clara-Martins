import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { TimelineCategory, VerticalTimelineItem } from '../data/cvData';

interface HorizontalTimelineProps {
  items: VerticalTimelineItem[];
}

const CATEGORY_TEXT: Record<TimelineCategory, string> = {
  experiencia: 'Experiência Profissional',
  academica: 'Formação Académica',
  continua: 'Formação Contínua',
};

export const HorizontalTimeline: React.FC<HorizontalTimelineProps> = ({ items }) => {
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const yearAnchorRefs = useRef<Record<number, HTMLDivElement | null>>({});
  const isDraggingRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragScrollLeftRef = useRef(0);
  const [isDragging, setIsDragging] = useState(false);

  // Present chronological order left-to-right (oldest -> newest) on the website
  const chronologicalItems = useMemo(() => {
    return [...items].reverse().sort((a, b) => a.sortYear - b.sortYear);
  }, [items]);

  const years = useMemo(() => {
    const seen = new Set<number>();
    const list: number[] = [];
    for (const item of chronologicalItems) {
      if (!seen.has(item.sortYear)) {
        seen.add(item.sortYear);
        list.push(item.sortYear);
      }
    }
    return list;
  }, [chronologicalItems]);

  const [activeYear, setActiveYear] = useState<number | null>(years[0] ?? null);

  useEffect(() => {
    setActiveYear((prev) => {
      if (prev !== null && years.includes(prev)) return prev;
      return years[0] ?? null;
    });
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTo({ left: 0, behavior: 'auto' });
    }
  }, [years]);

  const scrollToYear = useCallback((year: number) => {
    setActiveYear(year);
    const container = scrollContainerRef.current;
    const anchor = yearAnchorRefs.current[year];
    if (!container || !anchor) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const containerRect = container.getBoundingClientRect();
    const anchorRect = anchor.getBoundingClientRect();
    const targetLeft = Math.max(
      0,
      container.scrollLeft + (anchorRect.left - containerRect.left) - 48
    );
    container.scrollTo({
      left: targetLeft,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  }, []);

  const handleScrollSync = useCallback(() => {
    const container = scrollContainerRef.current;
    if (!container || years.length === 0) return;

    const containerRect = container.getBoundingClientRect();
    const pivot = containerRect.left + containerRect.width * 0.3;
    let currentYear = years[0];
    for (const year of years) {
      const el = yearAnchorRefs.current[year];
      if (el && el.getBoundingClientRect().left <= pivot) {
        currentYear = year;
      }
    }
    setActiveYear(currentYear);
  }, [years]);

  const stepScroll = useCallback((direction: -1 | 1) => {
    const container = scrollContainerRef.current;
    if (!container) return;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const delta = Math.max(280, Math.round(container.clientWidth * 0.65)) * direction;
    container.scrollBy({
      left: delta,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  }, []);

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    const container = scrollContainerRef.current;
    if (!container || e.button !== 0) return;
    isDraggingRef.current = true;
    setIsDragging(true);
    dragStartXRef.current = e.pageX - container.offsetLeft;
    dragScrollLeftRef.current = container.scrollLeft;
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const container = scrollContainerRef.current;
    if (!isDraggingRef.current || !container) return;
    e.preventDefault();
    const x = e.pageX - container.offsetLeft;
    const walk = (x - dragStartXRef.current) * 1.15;
    container.scrollLeft = dragScrollLeftRef.current - walk;
  };

  const endDrag = () => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    setIsDragging(false);
  };

  if (chronologicalItems.length === 0) {
    return (
      <div className="bg-white/90 border border-[#EABAC9] rounded-2xl p-8 text-center text-sm text-[#5E3846]">
        Sem registos disponíveis para o filtro selecionado.
      </div>
    );
  }

  return (
    <div className="bg-white/65 backdrop-blur-[2px] border border-[#EABAC9] rounded-2xl p-5 sm:p-7">
      {/* Year Selector Strip */}
      <div
        role="tablist"
        aria-label="Selecionar ano no cronograma"
        className="flex items-center gap-4 sm:gap-6 overflow-x-auto pb-3 mb-4 border-b border-[#EABAC9]/80 rose-scrollbar"
      >
        {years.map((year) => {
          const isActive = activeYear === year;
          return (
            <button
              key={year}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => scrollToYear(year)}
              className={`relative pb-2 font-[family-name:var(--font-mono)] text-sm font-medium tabular-nums whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#C23564] ${
                isActive ? 'text-[#C23564]' : 'text-[#8A5668] hover:text-[#2B121B]'
              }`}
            >
              {year}
              {isActive && (
                <span
                  aria-hidden="true"
                  className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#C23564] rounded-full"
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Horizontal Staggered Timeline Track */}
      <div className="relative">
        <div
          ref={scrollContainerRef}
          onScroll={handleScrollSync}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={endDrag}
          onMouseLeave={endDrag}
          className={`overflow-x-auto pb-4 rose-scrollbar ${
            isDragging ? 'cursor-grabbing select-none' : 'cursor-grab'
          }`}
        >
          <div className="inline-flex items-stretch min-w-max px-12 sm:px-16 py-2">
            {chronologicalItems.map((item, idx) => {
              const isTop = idx % 2 === 0;
              const isFirstOfYear =
                idx === 0 || chronologicalItems[idx - 1].sortYear !== item.sortYear;
              const isActiveYearItem = activeYear === item.sortYear;
              const isMajor = item.category === 'experiencia' || item.category === 'academica';

              const cardContent = (
                <article
                  className={`w-[260px] sm:w-[290px] rounded-xl p-4 sm:p-5 border transition-colors duration-200 bg-white/96 flex flex-col justify-between ${
                    isActiveYearItem
                      ? 'border-[#C23564]/75 shadow-[0_12px_28px_-18px_rgba(194,53,100,0.4)]'
                      : 'border-[#EABAC9] hover:border-[#C23564]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-[11px]">
                      <span className="font-[family-name:var(--font-mono)] font-medium text-[#9E254D] tabular-nums">
                        {item.date}
                      </span>
                      <span className="text-[#8A5668] font-medium truncate">
                        {CATEGORY_TEXT[item.category]}
                      </span>
                    </div>

                    <h4 className="mt-2 font-[family-name:var(--font-sans)] text-sm sm:text-[15px] font-semibold text-[#2B121B] leading-snug group-hover:text-[#C23564] transition-colors duration-150">
                      {item.title}
                    </h4>
                  </div>

                  <div className="mt-3 pt-2.5 border-t border-[#EABAC9]/65 text-xs text-[#5E3846] leading-relaxed">
                    <p className="font-medium text-[#5E3846]">{item.subtitle}</p>
                    {item.meta?.trim() && (
                      <p className="mt-0.5 font-[family-name:var(--font-mono)] text-[11px] text-[#8A5668] tabular-nums">
                        {item.meta}
                      </p>
                    )}
                  </div>
                </article>
              );

              return (
                <div
                  key={item.id}
                  ref={(el) => {
                    if (isFirstOfYear) {
                      yearAnchorRefs.current[item.sortYear] = el;
                    }
                  }}
                  className="group relative w-[185px] sm:w-[205px] shrink-0 flex flex-col items-center"
                >
                  {/* Top Half (Cards at even indices) */}
                  <div className="h-[265px] w-full flex flex-col justify-end items-center relative">
                    {isTop ? (
                      <>
                        <div className="relative z-10">{cardContent}</div>
                        <div
                          aria-hidden="true"
                          className={`w-[1.5px] h-7 transition-colors duration-200 ${
                            isActiveYearItem
                              ? 'bg-[#C23564]'
                              : 'bg-[#EABAC9] group-hover:bg-[#C23564]'
                          }`}
                        />
                      </>
                    ) : (
                      isFirstOfYear && (
                        <span className="mb-2 font-[family-name:var(--font-mono)] text-xs font-semibold text-[#C23564] tabular-nums">
                          {item.sortYear}
                        </span>
                      )
                    )}
                  </div>

                  {/* Center Horizontal Spine & Node */}
                  <div className="relative h-9 w-full flex items-center justify-center">
                    <span
                      aria-hidden="true"
                      className={`absolute top-1/2 -translate-y-1/2 h-[1.5px] bg-[#EABAC9] ${
                        idx === 0
                          ? 'left-1/2 right-0'
                          : idx === chronologicalItems.length - 1
                            ? 'left-0 right-1/2'
                            : 'inset-x-0'
                      }`}
                    />

                    {isFirstOfYear ? (
                      <button
                        type="button"
                        onClick={() => scrollToYear(item.sortYear)}
                        aria-label={`Ano ${item.sortYear}: ${item.title}`}
                        className={`relative z-10 w-3.5 h-3.5 rotate-45 border-2 transition-transform duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C23564] ${
                          isActiveYearItem
                            ? 'bg-[#C23564] border-[#C23564] scale-110'
                            : 'bg-[#FCECF1] border-[#C23564] hover:scale-110'
                        }`}
                      />
                    ) : (
                      <span
                        aria-hidden="true"
                        className={`relative z-10 rounded-full transition-colors duration-150 ${
                          isMajor
                            ? 'w-3 h-3 bg-[#C23564] ring-4 ring-[#FCECF1]'
                            : 'w-2.5 h-2.5 bg-white border-2 border-[#C23564] group-hover:bg-[#C23564]'
                        }`}
                      />
                    )}
                  </div>

                  {/* Bottom Half (Cards at odd indices) */}
                  <div className="h-[265px] w-full flex flex-col justify-start items-center relative">
                    {!isTop ? (
                      <>
                        <div
                          aria-hidden="true"
                          className={`w-[1.5px] h-7 transition-colors duration-200 ${
                            isActiveYearItem
                              ? 'bg-[#C23564]'
                              : 'bg-[#EABAC9] group-hover:bg-[#C23564]'
                          }`}
                        />
                        <div className="relative z-10">{cardContent}</div>
                      </>
                    ) : (
                      isFirstOfYear && (
                        <span className="mt-2 font-[family-name:var(--font-mono)] text-xs font-semibold text-[#C23564] tabular-nums">
                          {item.sortYear}
                        </span>
                      )
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Footer Guidance & Navigation Arrows */}
      <div className="mt-3 pt-3 border-t border-[#EABAC9]/75 flex flex-wrap items-center justify-between gap-3">
        <p className="font-[family-name:var(--font-mono)] text-xs text-[#8A5668]">
          ← arrasta ou desliza na horizontal →
        </p>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => stepScroll(-1)}
            aria-label="Deslocar cronograma para a esquerda"
            className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-white hover:bg-[#F8D8E3] border border-[#EABAC9] text-[#2B121B] transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C23564]"
          >
            <ChevronLeft className="w-4 h-4 text-[#C23564]" />
          </button>
          <button
            type="button"
            onClick={() => stepScroll(1)}
            aria-label="Deslocar cronograma para a direita"
            className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-white hover:bg-[#F8D8E3] border border-[#EABAC9] text-[#2B121B] transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C23564]"
          >
            <ChevronRight className="w-4 h-4 text-[#C23564]" />
          </button>
        </div>
      </div>
    </div>
  );
};
