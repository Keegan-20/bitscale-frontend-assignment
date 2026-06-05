"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { cn } from "@/lib/utils";

const SLIDES = [
  {
    videoId: "U2LgQEHo31A",
    title: "How to Integrate 2 Way HubSpot",
    description:
      "This walkthrough covers how you can find the top performing posts on LinkedIn based on a keyword and all information of the people who posted…",
    posted: "Posted today",
  },
  {
    videoId: "Kmb9jlHlLG4",
    title: "Setting Custom API Endpoints on Bitscale",
    description:
      "Learn how to configure custom API endpoints for lead enrichment and B2B outbound workflows directly inside Bitscale.",
    posted: "Posted 2 days ago",
  },
  {
    videoId: "w7g-RPhh8No",
    title: "Lead Enrichment with Bitscale",
    description:
      "Discover how to automatically enrich your leads using Bitscale's powerful data enrichment platform and AI-powered tools.",
    posted: "Posted 3 days ago",
  },
  {
    videoId: "Dc4On_PTw1Y",
    title: "Scale B2B Outbound with AI",
    description:
      "Scale your B2B outbound efforts using AI-powered automation workflows and smart sequencing built into Bitscale.",
    posted: "Posted 1 week ago",
  },
];

const AUTO_ADVANCE_MS = 4000;
const SLIDE_MS = 800;
const EASE = "cubic-bezier(0.4, 0, 0.2, 1)";

function getDirection(from: number, to: number): "next" | "prev" {
  // Wrap-around cases
  if (from === SLIDES.length - 1 && to === 0) return "next";
  if (from === 0 && to === SLIDES.length - 1) return "prev";
  return to > from ? "next" : "prev";
}

export function LatestCard() {
  // `active`   — dot indicator, updates immediately
  // `current`  — slide fully in view (currentRef keeps it fresh for closures)
  // `incoming` — slide animating in (null when idle)
  const [active, setActive] = useState(0);
  const [current, setCurrent] = useState(0);
  const currentRef = useRef(0);
  const [incoming, setIncoming] = useState<number | null>(null);
  const [direction, setDirection] = useState<"next" | "prev">("next");
  const animatingRef = useRef(false);

  const [playing, setPlaying] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  const goTo = useCallback((index: number) => {
    if (animatingRef.current || index === currentRef.current) return;

    const dir = getDirection(currentRef.current, index);
    animatingRef.current = true;
    setActive(index);
    setDirection(dir);
    setIncoming(index);

    setTimeout(() => {
      currentRef.current = index;
      setCurrent(index);
      setIncoming(null);
      animatingRef.current = false;
    }, SLIDE_MS);
  }, []);

  const advance = useCallback(() => {
    goTo((currentRef.current + 1) % SLIDES.length);
  }, [goTo]);

  useEffect(() => {
    if (playing) return;
    const id = setInterval(advance, AUTO_ADVANCE_MS);
    return () => clearInterval(id);
  }, [advance, playing]);

  useEffect(() => {
    document.body.style.overflow = playing ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [playing]);

  const outAnim = direction === "next"
    ? `slideOutLeft  ${SLIDE_MS}ms ${EASE} forwards`
    : `slideOutRight ${SLIDE_MS}ms ${EASE} forwards`;
  const inAnim = direction === "next"
    ? `slideInRight ${SLIDE_MS}ms ${EASE} forwards`
    : `slideInLeft  ${SLIDE_MS}ms ${EASE} forwards`;

  return (
    <>
      <Card interactive className="bg-[#E7F3F880] p-4 shadow-none dark:bg-[#102230]">
        {/* Header row */}
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-base font-semibold text-brand-600">
            Latest from Bitscale
          </h2>
          <div className="flex items-center gap-1.5" role="tablist" aria-label="Slides">
            {SLIDES.map((_, i) => (
              <button
                key={i}
                type="button"
                role="tab"
                aria-selected={i === active}
                aria-label={`Go to slide ${i + 1}`}
                onClick={() => goTo(i)}
                className="group h-2 py-1"
              >
                <span
                  className={cn(
                    "block h-1.5 rounded-full transition-all duration-500 ease-in-out",
                    i === active
                      ? "w-[22px] bg-brand-600"
                      : "w-2 bg-ink-200 group-hover:bg-ink-300",
                  )}
                />
              </button>
            ))}
          </div>
        </div>

        {/*
          overflow-hidden clips the slides as they travel.
          Height is locked to the thumbnail height (w-150 * 3/4 = 112px)
          so the card never resizes during transitions.
        */}
        <div className="relative h-[112px] overflow-hidden">
          {/* Exiting slide */}
          <div
            className="absolute inset-0 flex gap-4"
            style={{ animation: incoming !== null ? outAnim : undefined }}
          >
            <SlideContent slide={SLIDES[current]} onPlay={setPlaying} />
          </div>

          {/* Entering slide */}
          {incoming !== null && (
            <div
              className="absolute inset-0 flex gap-4"
              style={{ animation: inAnim }}
            >
              <SlideContent slide={SLIDES[incoming]} onPlay={setPlaying} />
            </div>
          )}
        </div>
      </Card>

      {/* Video modal — portalled to <body> to escape ancestor stacking contexts */}
      {mounted && playing &&
        createPortal(
          <div
            className="fixed inset-0 z-[9999] flex items-center justify-center p-6"
            onClick={() => setPlaying(null)}
          >
            <div className="absolute inset-0 bg-black/25 backdrop-blur-[6px]" />
            <div
              className="relative z-10 w-full max-w-3xl overflow-hidden rounded-2xl bg-surface shadow-[0_24px_60px_rgba(0,0,0,0.35)]"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setPlaying(null)}
                aria-label="Close video"
                className="absolute right-3 top-3 z-20 flex h-8 w-8 items-center justify-center rounded-full bg-black/40 text-white transition-colors hover:bg-black/60"
              >
                <X className="h-4 w-4" />
              </button>
              <div className="aspect-video">
                <iframe
                  src={`https://www.youtube.com/embed/${playing}?autoplay=1`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="h-full w-full"
                  title="Bitscale video"
                />
              </div>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}

function SlideContent({
  slide,
  onPlay,
}: {
  slide: (typeof SLIDES)[number];
  onPlay: (id: string) => void;
}) {
  return (
    <>
      <button
        type="button"
        aria-label={`Play: ${slide.title}`}
        onClick={() => onPlay(slide.videoId)}
        className="group relative aspect-[4/3] w-[150px] shrink-0 overflow-hidden rounded-xl ring-1 ring-inset ring-ink-200/60"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`https://img.youtube.com/vi/${slide.videoId}/hqdefault.jpg`}
          alt={slide.title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 flex items-center justify-center bg-black/20 transition-colors duration-300 group-hover:bg-black/30">
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white/95 shadow-card transition-transform duration-300 ease-out group-hover:scale-110 group-active:scale-95">
            <svg viewBox="0 0 24 24" className="ml-0.5 h-5 w-5 fill-brand-600">
              <path d="M8 5v14l11-7z" />
            </svg>
          </span>
        </div>
      </button>

      <div className="min-w-0 flex-1">
        <h3 className="line-clamp-2 text-[13px] font-medium text-ink-900">
          {slide.title}
        </h3>
        <p className="mt-1 line-clamp-3 text-xs leading-relaxed text-ink-500">
          {slide.description}
        </p>
        <p className="mt-3 text-xs font-medium text-ink-400">{slide.posted}</p>
      </div>
    </>
  );
}
