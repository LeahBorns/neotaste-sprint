"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { StatusBar } from "@/app/components/StatusBar";

const CUISINES = [
  { id: "burger",    emoji: "🍔", label: "Burger",    bg: "#feeac6" },
  { id: "cafe",      emoji: "☕️", label: "Café",      bg: "#e5e7e2" },
  { id: "pizza",     emoji: "🍕", label: "Pizza",     bg: "#fee0e1" },
  { id: "sushi",     emoji: "🍣", label: "Sushi",     bg: "#fef0f1" },
  { id: "bowl",      emoji: "🥣", label: "Bowl",      bg: "#edfbf1" },
  { id: "asian",     emoji: "🍜", label: "Asian",     bg: "#faeeda" },
  { id: "tacos",     emoji: "🌮", label: "Tacos",     bg: "#feeac6" },
  { id: "brunch",    emoji: "🥞", label: "Brunch",    bg: "#faeeda" },
  { id: "indian",    emoji: "🍛", label: "Indian",    bg: "#faeeda" },
  { id: "bbq",       emoji: "🔥", label: "BBQ",       bg: "#fef0f1" },
  { id: "vegan",     emoji: "🌱", label: "Vegan",     bg: "#edfbf1" },
  { id: "dessert",   emoji: "🍰", label: "Dessert",   bg: "#fef0f1" },
  { id: "breakfast", emoji: "🍳", label: "Breakfast", bg: "#e5e7e2" },
];

function CheckmarkIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="10" cy="10" r="10" fill="#53f293" />
      <path d="M5.5 10.5L8.5 13.5L14.5 7" stroke="#0a0a0a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}


interface CuisineCardProps {
  emoji: string;
  label: string;
  emojiBackground: string;
  selected: boolean;
  onToggle: () => void;
  disabled: boolean;
}

function CuisineCard({ emoji, label, emojiBackground, selected, onToggle, disabled }: CuisineCardProps) {
  return (
    <button
      onClick={onToggle}
      disabled={disabled}
      className="relative flex flex-col items-center justify-center gap-2 p-4 rounded-lg border w-full transition-colors cursor-pointer"
      style={{
        backgroundColor: selected ? "#11301d" : "#ffffff",
        borderColor: selected ? "#11301d" : "rgba(0,0,0,0.1)",
        opacity: disabled ? 0.4 : 1,
      }}
    >
      <div
        className="flex items-center justify-center rounded-full shrink-0"
        style={{ width: 56, height: 56, backgroundColor: emojiBackground }}
      >
        <span className="text-[30px] leading-none">{emoji}</span>
      </div>
      <span
        className="text-[14px] font-semibold leading-[18px] whitespace-nowrap"
        style={{ color: selected ? "#fefefe" : "#0a0a0a" }}
      >
        {label}
      </span>
      {selected && (
        <span className="absolute top-1.5 right-1.5">
          <CheckmarkIcon />
        </span>
      )}
    </button>
  );
}

export default function OnboardingSelectPage() {
  const [selected, setSelected] = useState<string[]>([]);
  const router = useRouter();

  function toggle(id: string) {
    setSelected((prev) => {
      if (prev.includes(id)) return prev.filter((s) => s !== id);
      if (prev.length >= 3) return prev;
      return [...prev, id];
    });
  }

  return (
    <>
      <StatusBar />

      {/* Nav */}
      <div className="flex items-center justify-between px-4 pb-2 shrink-0">
        <button className="flex items-center justify-center w-11 h-11 rounded-full bg-[#f5f5f5]">
          <svg width="10" height="17" viewBox="0 0 10 17" fill="none">
            <path d="M9 1L1.5 8.5L9 16" stroke="#0a0a0a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>

        <div className="flex items-center gap-1">
          <div className="w-8 h-1 rounded-full bg-[#11301d]" />
          <div className="w-8 h-1 rounded-full bg-[#e5e5e5]" />
          <div className="w-8 h-1 rounded-full bg-[#e5e5e5]" />
        </div>

        <button
          className="text-[12px] font-semibold leading-4"
          style={{ color: "rgba(0,0,0,0.7)" }}
          onClick={() => router.push("/home")}
        >
          Skip for now
        </button>
      </div>

      {/* Scrollable content */}
      <div className="flex-1 overflow-y-auto">
        <div className="px-4 pt-1 pb-4">
          <h1 className="text-[32px] font-bold leading-[38px] text-[#0a0a0a] mb-2">
            What are you into?
          </h1>
          <p className="text-[14px] font-medium leading-5 mb-6" style={{ color: "rgba(0,0,0,0.7)" }}>
            Pick up to 3. We&apos;ll use it to spin up a taste scene — recommendations that actually feel like you
          </p>

          <div className="grid grid-cols-3 gap-3 mb-6">
            {CUISINES.map((cuisine) => (
              <CuisineCard
                key={cuisine.id}
                emoji={cuisine.emoji}
                label={cuisine.label}
                emojiBackground={cuisine.bg}
                selected={selected.includes(cuisine.id)}
                onToggle={() => toggle(cuisine.id)}
                disabled={!selected.includes(cuisine.id) && selected.length >= 3}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Continue button */}
      <div className="shrink-0 px-4 pb-8 pt-3 bg-[#fefefe]">
        <button
          onClick={() => router.push("/home")}
          className="w-full py-4 rounded-2xl text-[16px] font-semibold leading-5 text-[#0a0a0a] transition-colors"
          style={{ backgroundColor: "#53f293" }}
        >
          Continue
        </button>
      </div>
    </>
  );
}
