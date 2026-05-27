"use client";

import { useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { StatusBar } from "@/app/components/StatusBar";
import { ALL_RESTAURANTS, RESTAURANT_DETAILS } from "@/app/lib/data";

// ─── Data ─────────────────────────────────────────────────────────────────────

const TAGS = [
  "Great Deal",
  "Would go again",
  "Worth the trip",
  "Service on point",
  "Great Vibes",
  "Big Portions",
  "Solo-friendly",
  "Great date night",
  "Photo-worthy",
  "Quick Services",
];

// ─── Icons ───────────────────────────────────────────────────────────────────

function StarIcon({ filled }: { filled: boolean }) {
  return (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
      <path
        d="M16 3L19.9 11.3L29 12.5L22.5 18.8L24.2 28L16 23.5L7.8 28L9.5 18.8L3 12.5L12.1 11.3L16 3Z"
        fill={filled ? "#53f293" : "none"}
        stroke={filled ? "#53f293" : "rgba(255,255,255,0.35)"}
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ChevronLeftIcon() {
  return (
    <svg width="10" height="17" viewBox="0 0 10 17" fill="none">
      <path d="M9 1L1.5 8.5L9 16" stroke="#fefefe" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function PencilIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" className="shrink-0">
      <path d="M14.5 2.5L17.5 5.5L6.5 16.5L2.5 17.5L3.5 13.5L14.5 2.5Z" stroke="#fefefe" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function PlusIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <path d="M12 5V19M5 12H19" stroke="#0a0a0a" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

// ─── Main content (reads search params) ──────────────────────────────────────

function ReviewContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const restaurantId = searchParams.get("restaurantId") || "camping-coffee";
  const deal = searchParams.get("deal") || "2for1 Bowl";

  const restaurant = ALL_RESTAURANTS.find((r) => r.id === restaurantId);
  const details = RESTAURANT_DETAILS[restaurantId];
  const heroImage = details?.gallery[0] ?? "/images/brunch-restaurant-5.jpg";

  const [rating, setRating] = useState(4);
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [showNote, setShowNote] = useState(false);
  const [note, setNote] = useState("");

  const toggleTag = (tag: string) =>
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );

  return (
    <div className="bg-[#11301d] flex flex-col h-full overflow-hidden">

      {/* ── Scrollable body ─────────────────────────────────────────────── */}
      <div className="flex-1 overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">

        {/* Hero image */}
        <div className="relative h-[229px] shrink-0 overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={heroImage} alt="" className="absolute inset-0 w-full h-full object-cover" />
          {/* Dark green gradient — image fades into bg */}
          <div
            className="absolute inset-0"
            style={{ background: "linear-gradient(to bottom, rgba(17,48,29,0.13) 0%, rgba(17,48,29,0.88) 100%)" }}
          />
          {/* Subtle white wash at very top so status bar is legible */}
          <div className="absolute top-0 left-0 right-0 h-16 bg-gradient-to-b from-white/10 to-transparent" />

          {/* Status bar */}
          <div className="absolute top-0 left-0 right-0">
            <StatusBar />
          </div>

          {/* Back button */}
          <button
            onClick={() => router.back()}
            className="absolute top-[58px] left-4 w-11 h-11 rounded-full flex items-center justify-center"
            style={{ backgroundColor: "rgba(255,255,255,0.15)", backdropFilter: "blur(8px)" }}
            aria-label="Go back"
          >
            <ChevronLeftIcon />
          </button>
        </div>

        {/* Content — pulls up to overlap the dark gradient at bottom of hero */}
        <div className="-mt-[105px] relative px-5 flex flex-col gap-8 pb-10">

          {/* Heading + deal chip */}
          <div className="flex flex-col gap-2">
            <h1 className="text-[28px] font-bold text-[#fefefe] leading-[34px]">
              How was {restaurant?.name}?
            </h1>
            <div className="self-start bg-[#53f293] px-2 py-1 rounded-2xl">
              <span className="text-[12px] font-semibold text-[#1c1d28] leading-[16px]">{deal}</span>
            </div>
          </div>

          {/* Star rating */}
          <div className="flex justify-center gap-3">
            {[1, 2, 3, 4, 5].map((n) => (
              <button
                key={n}
                onClick={() => setRating(n)}
                className="p-1 transition-transform active:scale-90"
                aria-label={`Rate ${n} star${n !== 1 ? "s" : ""}`}
              >
                <StarIcon filled={n <= rating} />
              </button>
            ))}
          </div>

          {/* Highlights tags */}
          <div className="flex flex-col gap-4">
            <h2 className="text-[20px] font-bold text-[#fefefe] leading-[26px]">
              Share any highlights
            </h2>
            <div className="flex flex-wrap gap-3">
              {TAGS.map((tag) => {
                const active = selectedTags.includes(tag);
                return (
                  <button
                    key={tag}
                    onClick={() => toggleTag(tag)}
                    className="px-3 py-2 rounded-full border text-[14px] font-bold leading-[20px] transition-colors"
                    style={{
                      backgroundColor: active ? "#53f293" : "#11301d",
                      borderColor: active ? "#53f293" : "rgba(83,242,147,0.5)",
                      color: active ? "#0a0a0a" : "#fefefe",
                    }}
                  >
                    {tag}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Add a note */}
          <div className="flex flex-col gap-3">
            <button
              onClick={() => setShowNote((v) => !v)}
              className="flex items-center gap-2 self-start"
            >
              <PencilIcon />
              <span className="text-[14px] font-medium text-[#fefefe] leading-[20px]">
                Add a note (optional)
              </span>
            </button>
            {showNote && (
              <textarea
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Write your thoughts…"
                rows={3}
                className="w-full rounded-2xl px-4 py-3 text-[14px] font-medium leading-[20px] resize-none outline-none"
                style={{
                  backgroundColor: "rgba(255,255,255,0.08)",
                  border: "1px solid rgba(83,242,147,0.3)",
                  color: "#fefefe",
                }}
              />
            )}
          </div>

          {/* Photo upload */}
          <div className="flex flex-col gap-3">
            <div className="flex flex-col gap-1">
              <p className="text-[16px] font-bold text-[#fefefe] leading-[20px] tracking-[0.25px]">
                Take any great shots? Add a photo.
              </p>
              <p className="text-[12px] font-medium leading-[18px]" style={{ color: "rgba(254,254,254,0.7)" }}>
                Attach up to 10 photos to your review.
              </p>
            </div>
            <button className="w-full h-16 bg-[#f5f5f5] border-2 border-dashed border-[rgba(0,0,0,0.1)] rounded-lg flex items-center justify-center">
              <PlusIcon />
            </button>
          </div>

        </div>
      </div>

      {/* ── Sticky bottom bar ───────────────────────────────────────────── */}
      <div className="shrink-0 bg-[#11301d] pt-4 flex flex-col items-center">
        <div className="w-full px-4">
          <button
            onClick={() => router.push("/home")}
            className="w-full py-4 bg-[#53f293] rounded-2xl text-[16px] font-semibold text-[#0a0a0a] leading-[20px] text-center"
          >
            Continue
          </button>
        </div>
        {/* iOS home indicator */}
        <div className="h-[34px] flex items-end justify-center pb-2 w-full">
          <div className="w-[134px] h-[5px] rounded-full bg-[rgba(28,29,40,0.8)]" />
        </div>
      </div>

    </div>
  );
}

// ─── Page (Suspense required for useSearchParams) ─────────────────────────────

export default function ReviewPage() {
  return (
    <Suspense>
      <ReviewContent />
    </Suspense>
  );
}
