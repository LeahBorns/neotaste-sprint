"use client";

import { useState, useRef, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { StatusBar } from "@/app/components/StatusBar";
import { BottomTabBar } from "@/app/components/BottomTabBar";
import {
  ALL_RESTAURANTS,
  RESTAURANT_DETAILS,
  type DetailDeal,
  type ReviewData,
} from "@/app/lib/data";
import { addBooking } from "@/app/lib/bookings-store";
import { hasFriends } from "@/app/lib/friends-store";

// ─── Icons ───────────────────────────────────────────────────────────────────

function StarIcon({ filled = true, size = 14 }: { filled?: boolean; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 12 12" fill="none" className="shrink-0">
      <path
        d="M6 1L7.5 4.2L11 4.6L8.5 7L9.1 10.5L6 8.8L2.9 10.5L3.5 7L1 4.6L4.5 4.2L6 1Z"
        fill={filled ? "#FCD413" : "#e5e5e5"}
      />
    </svg>
  );
}

function BoltIcon({ color = "#53f293" }: { color?: string }) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="shrink-0">
      <path d="M9 2L4 9H8L7 14L12 7H8L9 2Z" fill={color} />
    </svg>
  );
}

function GiftIcon({ color = "#53f293" }: { color?: string }) {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" className="shrink-0">
      <path d="M1 4.5H11V6H1V4.5Z" stroke={color} strokeWidth="1.2" strokeLinecap="round" />
      <path d="M2 6H10V11H2V6Z" stroke={color} strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M6 4.5V11M4 4.5C4 4.5 3 2 6 2C9 2 8 4.5 8 4.5" stroke={color} strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function RefreshIcon({ color = "#53f293" }: { color?: string }) {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" className="shrink-0">
      <path d="M10.5 6A4.5 4.5 0 1 1 6 1.5M6 1.5L8.5 4M6 1.5L3.5 4" stroke={color} strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function HeartIcon({ filled }: { filled: boolean }) {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="shrink-0">
      <path
        d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"
        fill={filled ? "#ef4444" : "none"}
        stroke={filled ? "#ef4444" : "#0a0a0a"}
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
      <path d="M9 1L1.5 8.5L9 16" stroke="#0a0a0a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ChevronDownIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="shrink-0">
      <path d="M4 6L8 10L12 6" stroke="#0a0a0a" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function BookOpenIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="shrink-0">
      <path d="M8 13.5C8 13.5 3 11 1.5 3V2.5H6.5C7.5 2.5 8 3.5 8 3.5C8 3.5 8.5 2.5 9.5 2.5H14.5V3C13 11 8 13.5 8 13.5Z" stroke="#0a0a0a" strokeWidth="1.3" strokeLinejoin="round" />
      <path d="M8 3.5V13.5" stroke="#0a0a0a" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}

function MapPinIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="shrink-0">
      <path d="M8 1.5C5.79 1.5 4 3.29 4 5.5C4 8.5 8 14.5 8 14.5C8 14.5 12 8.5 12 5.5C12 3.29 10.21 1.5 8 1.5Z" stroke="#0a0a0a" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="8" cy="5.5" r="1.5" stroke="#0a0a0a" strokeWidth="1.3" />
    </svg>
  );
}

function ShareIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="shrink-0">
      <path d="M8 10.5V2.5M8 2.5L5 5.5M8 2.5L11 5.5" stroke="#0a0a0a" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M3.5 8.5V12.5C3.5 13.05 3.95 13.5 4.5 13.5H11.5C12.05 13.5 12.5 13.05 12.5 12.5V8.5" stroke="#0a0a0a" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="shrink-0">
      <path d="M3 2.5H6L7.5 6L5.5 7C6.33 8.67 7.33 9.67 9 10.5L10 8.5L13.5 10V13C13.5 13 10 14.5 5 8C0 1.5 2.5 2.5 3 2.5Z" stroke="#0a0a0a" strokeWidth="1.3" strokeLinejoin="round" />
    </svg>
  );
}

function SignpostIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="shrink-0">
      <path d="M8 2V14" stroke="#0a0a0a" strokeWidth="1.3" strokeLinecap="round" />
      <path d="M8 4H12.5L14 5.5L12.5 7H8V4Z" stroke="#0a0a0a" strokeWidth="1.3" strokeLinejoin="round" />
      <path d="M8 8.5H4L2.5 10L4 11.5H8V8.5Z" stroke="#0a0a0a" strokeWidth="1.3" strokeLinejoin="round" />
    </svg>
  );
}

function ClockIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="shrink-0">
      <circle cx="8" cy="8" r="5.5" stroke="#0a0a0a" strokeWidth="1.3" />
      <path d="M8 5V8L10 10" stroke="#0a0a0a" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function CopyIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="shrink-0">
      <rect x="5" y="5" width="8" height="8" rx="1.5" stroke="#0a0a0a" strokeWidth="1.3" />
      <path d="M3 11V3H11" stroke="#0a0a0a" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function FlagIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="shrink-0">
      <path d="M3.5 2.5V13.5" stroke="#0a0a0a" strokeWidth="1.3" strokeLinecap="round" />
      <path d="M3.5 3L12 4.5L10 7.5L12 10.5H3.5V3Z" stroke="#0a0a0a" strokeWidth="1.3" strokeLinejoin="round" />
    </svg>
  );
}

// ─── Atoms ───────────────────────────────────────────────────────────────────

function CommunityBadge({ text }: { text: string }) {
  return (
    <div className="self-start inline-flex px-2 py-0.5 bg-[#dff0ff] border border-[#069af1] rounded-full text-[12px] font-medium text-[#0a0a0a] whitespace-nowrap">
      {text}
    </div>
  );
}

function Dot() {
  return <span className="w-[3px] h-[3px] rounded-full bg-[#737373] shrink-0 inline-block" />;
}

function PriceLevel({ level }: { level: number }) {
  return (
    <span className="text-[14px] font-medium">
      <span className="text-[#0a0a0a]">{"€".repeat(level)}</span>
      <span className="text-[rgba(0,0,0,0.3)]">{"€".repeat(4 - level)}</span>
    </span>
  );
}

// ─── Gallery ─────────────────────────────────────────────────────────────────

function GalleryStrip({ gallery }: { gallery: string[] }) {
  const [large, ...rest] = gallery;
  const pairs: string[][] = [];
  for (let i = 0; i < rest.length; i += 2) pairs.push(rest.slice(i, i + 2));

  return (
    <div className="overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden mt-4">
      <div className="flex gap-2 pl-4 pr-4" style={{ height: 274 }}>
        <div className="relative rounded-2xl overflow-hidden shrink-0 bg-[#f0f0f0]" style={{ width: 274, height: 274 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={large} alt="" className="w-full h-full object-cover" />
        </div>
        {pairs.map((pair, pairIdx) => (
          <div key={pairIdx} className="flex flex-col gap-2 shrink-0" style={{ width: 133 }}>
            {pair.map((img, imgIdx) => {
              const isLast = pairIdx === pairs.length - 1 && imgIdx === pair.length - 1;
              return (
                <div key={imgIdx} className="relative rounded-2xl overflow-hidden bg-[#f0f0f0]" style={{ height: 133 }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={img} alt="" className="w-full h-full object-cover" />
                  {isLast && (
                    <div className="absolute inset-0 bg-[rgba(0,0,0,0.6)] rounded-2xl flex items-center justify-center">
                      <p className="text-[#fefefe] text-[13px] font-semibold text-center leading-[18px]">
                        See all<br />{gallery.length}+ photos
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Tabs ─────────────────────────────────────────────────────────────────────

type Tab = "deals" | "reviews" | "about";
const TABS: { id: Tab; label: string }[] = [
  { id: "deals", label: "Deals" },
  { id: "reviews", label: "Reviews" },
  { id: "about", label: "About" },
];

function TabBar({ active, onSelect }: { active: Tab; onSelect: (t: Tab) => void }) {
  return (
    <div className="sticky top-0 z-10 bg-[#fefefe] border-b border-[rgba(0,0,0,0.1)] flex shrink-0">
      {TABS.map((tab) => (
        <button
          key={tab.id}
          onClick={() => onSelect(tab.id)}
          className={`flex-1 flex items-center justify-center px-4 py-4 text-[14px] font-semibold leading-[18px] border-b-[3px] transition-colors ${
            active === tab.id
              ? "border-[#11301d] text-[#0a0a0a]"
              : "border-transparent text-[#737373]"
          }`}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}

// ─── Deal card ───────────────────────────────────────────────────────────────

function BookDealButton({
  isDark,
  restaurantId,
  restaurantName,
  dealName,
  heroImage,
}: {
  isDark: boolean;
  restaurantId: string;
  restaurantName: string;
  dealName: string;
  heroImage: string;
}) {
  const router = useRouter();

  function handleBook() {
    addBooking({
      restaurantId,
      restaurantName,
      dealName,
      image: heroImage,
      dateLabel: "Today",
      timeRange: "12:00 – 20:00",
      redeemable: true,
    });
    router.push("/bookings");
  }

  return (
    <button
      onClick={handleBook}
      className="w-full py-3 rounded-2xl text-[14px] font-semibold leading-[18px] text-center"
      style={{
        backgroundColor: isDark ? "rgba(83,242,147,0.2)" : "rgba(0,0,0,0.1)",
        color: isDark ? "#53f293" : "#0a0a0a",
      }}
    >
      Book deal
    </button>
  );
}

function DealCard({
  deal,
  restaurantId,
  restaurantName,
  heroImage,
}: {
  deal: DetailDeal;
  restaurantId: string;
  restaurantName: string;
  heroImage: string;
}) {
  const isDark = deal.variant === "dark";
  const chipColor = isDark ? "#53f293" : "#0a0a0a";
  const chipBorder = isDark ? "rgba(83,242,147,0.3)" : "rgba(0,0,0,0.15)";

  return (
    <div className="relative">
      {/* Ticket notch — left */}
      <div
        className="absolute w-2 h-2 rounded-full bg-[#fefefe] z-10"
        style={{ left: -4, top: "calc(100% - 58px)" }}
      />
      {/* Ticket notch — right */}
      <div
        className="absolute w-2 h-2 rounded-full bg-[#fefefe] z-10"
        style={{ right: -4, top: "calc(100% - 58px)" }}
      />

      <div
        className="rounded-2xl p-4 flex flex-col gap-3"
        style={{ backgroundColor: isDark ? "#11301d" : "#53f293" }}
      >
        {/* Deal content */}
        <div className="flex flex-col gap-2">
          {/* Title */}
          <div className="flex items-center gap-2">
            {isDark && <BoltIcon />}
            <span
              className="text-[20px] font-bold leading-[26px]"
              style={{ color: isDark ? "#53f293" : "#0a0a0a" }}
            >
              {deal.title}
            </span>
          </div>

          {/* Meta chips */}
          <div className="flex items-center gap-1.5 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden -mx-4 px-4">
            <div
              className="flex items-center gap-1 px-2 py-1 rounded-full border shrink-0"
              style={{ borderColor: chipBorder }}
            >
              <GiftIcon color={chipColor} />
              <span className="text-[12px] font-semibold leading-[16px]" style={{ color: chipColor }}>
                Avg. {deal.avgValue}
              </span>
            </div>
            <div
              className="flex items-center gap-1 px-2 py-1 rounded-full border shrink-0"
              style={{ borderColor: chipBorder }}
            >
              <RefreshIcon color={chipColor} />
              <span className="text-[12px] font-semibold leading-[16px]" style={{ color: chipColor }}>
                {deal.availability}
              </span>
            </div>
            <div
              className="flex items-center px-2 py-1 rounded-full shrink-0"
              style={{
                backgroundColor: isDark ? "#53f293" : "#08180f",
              }}
            >
              <span
                className="text-[12px] font-medium leading-[18px] whitespace-nowrap"
                style={{ color: isDark ? "#08180f" : "#53f293" }}
              >
                {deal.redemptionBadge}
              </span>
            </div>
          </div>

          {/* Description */}
          <p
            className="text-[12px] font-medium leading-[18px]"
            style={{ color: isDark ? "rgba(83,242,147,0.8)" : "rgba(0,0,0,0.7)" }}
          >
            {deal.description}
          </p>
        </div>

        {/* Ticket divider */}
        <div
          className="border-t border-dashed -mx-4"
          style={{ borderColor: isDark ? "rgba(83,242,147,0.2)" : "rgba(0,0,0,0.15)" }}
        />

        {/* Book deal button */}
        <BookDealButton
          isDark={isDark}
          restaurantId={restaurantId}
          restaurantName={restaurantName}
          dealName={deal.title}
          heroImage={heroImage}
        />
      </div>
    </div>
  );
}

// ─── Reviews ─────────────────────────────────────────────────────────────────

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-[2px]">
      {[1, 2, 3, 4, 5].map((n) => (
        <StarIcon key={n} filled={n <= rating} size={14} />
      ))}
    </div>
  );
}

function ReviewItem({ review }: { review: ReviewData }) {
  const [liked, setLiked] = useState(false);

  return (
    <div className="flex flex-col gap-3 py-4 border-b border-[rgba(0,0,0,0.05)]">
      {/* Reviewer header */}
      <div className="flex flex-col gap-1">
        <div className="flex items-center gap-2">
          {review.avatarImage ? (
            <div className="w-8 h-8 rounded-full overflow-hidden shrink-0">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={review.avatarImage} alt={review.name} className="w-full h-full object-cover" />
            </div>
          ) : (
            <div
              className="w-8 h-8 rounded-full shrink-0 flex items-center justify-center"
              style={{ backgroundColor: review.avatarColor ?? "#e5e5e5" }}
            >
              <span className="text-[14px] font-bold text-[rgba(0,0,0,0.5)]">{review.avatarInitial}</span>
            </div>
          )}
          <span className="text-[16px] font-bold text-[#0a0a0a] leading-[20px] tracking-[0.25px]">
            {review.name}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <StarRating rating={review.rating} />
          <Dot />
          <span className="text-[12px] font-medium text-[rgba(0,0,0,0.7)] leading-[18px]">{review.timeAgo}</span>
        </div>
      </div>

      {/* Review text */}
      <p className="text-[14px] font-medium text-[#0a0a0a] leading-[20px]">{review.text}</p>

      {/* Review photos */}
      {review.images && review.images.length > 0 && (
        <div className="flex gap-2">
          {review.images.map((img, i) => (
            <div key={i} className="flex-1 rounded-xl overflow-hidden bg-[#f0f0f0]" style={{ height: 160 }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={img} alt="" className="w-full h-full object-cover" />
            </div>
          ))}
        </div>
      )}

      {/* Like */}
      <button
        onClick={() => setLiked((v) => !v)}
        className="flex items-center gap-1 self-start"
        aria-label="Like review"
      >
        <HeartIcon filled={liked} />
        <span className="text-[12px] font-semibold text-[#0a0a0a] leading-[16px]">
          {review.likes + (liked ? 1 : 0)}
        </span>
      </button>
    </div>
  );
}

// ─── Map placeholder ──────────────────────────────────────────────────────────

function MapPlaceholder() {
  return (
    <div className="relative w-full rounded-2xl overflow-hidden bg-[#e8e4de]" style={{ height: 185 }}>
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 358 185" preserveAspectRatio="xMidYMid slice">
        <rect x="0" y="0" width="358" height="185" fill="#e8e4de" />
        {/* Blocks */}
        <rect x="0" y="0" width="75" height="65" fill="#f0ebe3" />
        <rect x="85" y="0" width="110" height="65" fill="#d4e8c4" opacity="0.7" />
        <rect x="205" y="0" width="153" height="65" fill="#f0ebe3" />
        <rect x="0" y="75" width="75" height="110" fill="#f0ebe3" />
        <rect x="85" y="75" width="110" height="110" fill="#f0ebe3" />
        <rect x="205" y="75" width="80" height="50" fill="#bbdefb" opacity="0.6" />
        <rect x="205" y="135" width="153" height="50" fill="#f0ebe3" />
        {/* Streets */}
        <rect x="75" y="0" width="10" height="185" fill="white" opacity="0.85" />
        <rect x="195" y="0" width="10" height="185" fill="white" opacity="0.85" />
        <rect x="0" y="65" width="358" height="10" fill="white" opacity="0.85" />
        <rect x="0" y="125" width="205" height="8" fill="white" opacity="0.7" />
        <rect x="35" y="0" width="4" height="65" fill="white" opacity="0.55" />
        <rect x="140" y="0" width="4" height="65" fill="white" opacity="0.55" />
        <rect x="290" y="0" width="4" height="185" fill="white" opacity="0.55" />
        <rect x="35" y="75" width="4" height="110" fill="white" opacity="0.55" />
        <rect x="140" y="75" width="4" height="110" fill="white" opacity="0.55" />
      </svg>
      {/* Pin */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2" style={{ transform: "translate(-50%, -100%) translateY(-8px)" }}>
        <div className="w-9 h-9 bg-[#11301d] rounded-full flex items-center justify-center shadow-lg">
          <span className="text-[#53f293] text-[13px] font-bold">N</span>
        </div>
        <div
          className="mx-auto mt-[-2px]"
          style={{
            width: 0,
            height: 0,
            borderLeft: "6px solid transparent",
            borderRight: "6px solid transparent",
            borderTop: "8px solid #11301d",
          }}
        />
      </div>
    </div>
  );
}

// ─── Bottom tab bar ───────────────────────────────────────────────────────────


// ─── Page ─────────────────────────────────────────────────────────────────────

export default function RestaurantDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<Tab>("deals");
  const [saved, setSaved] = useState(false);
  const [friendsAdded, setFriendsAdded] = useState(false);

  useEffect(() => {
    setFriendsAdded(hasFriends());
  }, []);

  const scrollRef = useRef<HTMLDivElement>(null);
  const dealsRef = useRef<HTMLElement>(null);
  const reviewsRef = useRef<HTMLElement>(null);
  const aboutRef = useRef<HTMLElement>(null);

  const id = params.id as string;
  const restaurant = ALL_RESTAURANTS.find((r) => r.id === id);
  const details = RESTAURANT_DETAILS[id];

  useEffect(() => {
    const scrollEl = scrollRef.current;
    if (!scrollEl) return;

    const TAB_BAR_HEIGHT = 48;

    const handleScroll = () => {
      // When near the bottom, the last section wins even if it never reaches the top
      if (scrollEl.scrollTop + scrollEl.clientHeight >= scrollEl.scrollHeight - 24) {
        setActiveTab("about");
        return;
      }

      const containerTop = scrollEl.getBoundingClientRect().top;
      const triggerY = containerTop + TAB_BAR_HEIGHT + 10;

      const sections: { tab: Tab; ref: React.RefObject<HTMLElement | null> }[] = [
        { tab: "about", ref: aboutRef },
        { tab: "reviews", ref: reviewsRef },
        { tab: "deals", ref: dealsRef },
      ];

      for (const { tab, ref } of sections) {
        if (!ref.current) continue;
        if (ref.current.getBoundingClientRect().top <= triggerY) {
          setActiveTab(tab);
          return;
        }
      }

      setActiveTab("deals");
    };

    scrollEl.addEventListener("scroll", handleScroll, { passive: true });
    return () => scrollEl.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (tab: Tab) => {
    const refs: Record<Tab, React.RefObject<HTMLElement | null>> = {
      deals: dealsRef,
      reviews: reviewsRef,
      about: aboutRef,
    };
    const el = refs[tab].current;
    const scrollEl = scrollRef.current;
    if (!el || !scrollEl) return;

    const TAB_BAR_HEIGHT = 48;
    const containerTop = scrollEl.getBoundingClientRect().top;
    const elTop = el.getBoundingClientRect().top;
    const target = scrollEl.scrollTop + (elTop - containerTop) - TAB_BAR_HEIGHT;
    scrollEl.scrollTo({ top: target, behavior: "smooth" });
  };

  if (!restaurant || !details) {
    return (
      <>
        <StatusBar />
        <div className="flex-1 flex items-center justify-center px-4">
          <p className="text-[14px] text-[#737373]">Restaurant not found.</p>
        </div>
      </>
    );
  }

  return (
    <>
      <StatusBar />
      <div ref={scrollRef} className="flex-1 overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">

        {/* Back button */}
        <div className="px-4 pt-3 pb-1">
          <button
            onClick={() => router.back()}
            className="w-11 h-11 flex items-center justify-center rounded-full bg-[#f5f5f5]"
            aria-label="Go back"
          >
            <ChevronLeftIcon />
          </button>
        </div>

        {/* Restaurant info */}
        <div className="px-4 pt-2 flex flex-col gap-3">
          {friendsAdded && restaurant.friendBadge
            ? (
              <div
                className="self-start inline-flex items-center gap-1.5 px-1.5 py-0.5 rounded-full text-[11px] font-medium text-[#0a0a0a] whitespace-nowrap"
                style={{ border: "1px solid #3ee380", backgroundColor: "#d8ffe7" }}
              >
                {restaurant.friendAvatar && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={restaurant.friendAvatar} alt="" className="w-[18px] h-[18px] rounded-full object-cover shrink-0" />
                )}
                {restaurant.friendBadge}
              </div>
            )
            : restaurant.badge && <CommunityBadge text={restaurant.badge} />
          }
          <h1 className="text-[24px] font-bold text-[#0a0a0a] leading-[30px]">{restaurant.name}</h1>

          {/* Row 1: rating · category · price */}
          <div className="flex items-center gap-1.5 flex-wrap">
            <div className="flex items-center gap-1">
              <StarIcon filled size={16} />
              <span className="text-[14px] font-bold text-[#0a0a0a] leading-[20px]">{restaurant.rating}</span>
              <span className="text-[14px] font-medium text-[#737373] leading-[20px]">({restaurant.reviews})</span>
            </div>
            <Dot />
            <span className="text-[14px] font-medium text-[rgba(0,0,0,0.5)] leading-[20px]">{details.category}</span>
            <Dot />
            <PriceLevel level={details.priceLevel} />
          </div>

          {/* Row 2: open · hours · distance */}
          <div className="flex items-center gap-1.5">
            <span className={`text-[14px] font-medium leading-[20px] ${details.isOpen ? "text-[#0a0a0a]" : "text-[#ef4444]"}`}>
              {details.isOpen ? "Open" : "Closed"}
            </span>
            <Dot />
            <span className="text-[14px] font-medium text-[#737373] leading-[20px]">{details.hours}</span>
            <Dot />
            <span className="text-[14px] font-medium text-[#737373] leading-[20px]">{restaurant.distance}</span>
          </div>
        </div>

        {/* Quick action buttons */}
        <div className="overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden mt-4">
          <div className="flex gap-2 px-4 flex-nowrap">
            {[
              { icon: <BookOpenIcon />, label: "Menu" },
              { icon: <MapPinIcon />, label: "Location" },
              { icon: <ShareIcon />, label: "Share" },
            ].map(({ icon, label }) => (
              <button
                key={label}
                className="flex items-center gap-2 px-4 py-3 bg-[#f5f5f5] rounded-2xl shrink-0 text-[14px] font-semibold text-[#0a0a0a] leading-[18px]"
              >
                {icon}
                {label}
              </button>
            ))}
            <button
              onClick={() => setSaved((v) => !v)}
              className="flex items-center gap-2 px-4 py-3 bg-[#f5f5f5] rounded-2xl shrink-0 text-[14px] font-semibold text-[#0a0a0a] leading-[18px]"
              aria-label={saved ? "Unsave" : "Save"}
            >
              <HeartIcon filled={saved} />
              Save
            </button>
          </div>
        </div>

        {/* Photo gallery */}
        <GalleryStrip gallery={details.gallery} />

        {/* Sticky tab bar — scrollspy driven */}
        <TabBar active={activeTab} onSelect={scrollToSection} />

        {/* ── All sections — one continuous scroll ─────────────────────── */}
        <div className="flex flex-col px-4 pt-6 pb-8 gap-10">

          {/* Deals */}
          <section ref={dealsRef} className="flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <h2 className="text-[20px] font-bold text-[#0a0a0a] leading-[26px]">Deals</h2>
              <button className="flex items-center gap-1.5 px-3 py-2 bg-[#f5f5f5] rounded-xl text-[14px] font-semibold text-[#0a0a0a] leading-[18px]">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <circle cx="8" cy="8" r="6.5" stroke="#0a0a0a" strokeWidth="1.3" />
                  <path d="M8 7V11M8 5.5V5" stroke="#0a0a0a" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
                Info
              </button>
            </div>
            <div className="flex flex-col gap-3">
              {details.detailDeals.map((deal) => (
                <DealCard
                  key={deal.id}
                  deal={deal}
                  restaurantId={id}
                  restaurantName={restaurant.name}
                  heroImage={details.gallery[0]}
                />
              ))}
            </div>
          </section>

          {/* Reviews */}
          <section ref={reviewsRef} className="flex flex-col gap-4">
            <h2 className="text-[20px] font-bold text-[#0a0a0a] leading-[26px]">Reviews</h2>
            <div className="flex items-center gap-4">
              <span className="text-[48px] font-bold text-[#0a0a0a] leading-[52px] tracking-[-0.48px]">
                {restaurant.rating}
              </span>
              <div className="flex items-center gap-1.5">
                {[1, 2, 3, 4, 5].map((n) => (
                  <svg key={n} width="28" height="28" viewBox="0 0 12 12" fill="none">
                    <path
                      d="M6 1L7.5 4.2L11 4.6L8.5 7L9.1 10.5L6 8.8L2.9 10.5L3.5 7L1 4.6L4.5 4.2L6 1Z"
                      fill="#FCD413"
                    />
                  </svg>
                ))}
              </div>
            </div>
            <div>
              {details.reviews.map((review) => (
                <ReviewItem key={review.id} review={review} />
              ))}
            </div>
            <button className="w-full py-4 bg-[#f5f5f5] rounded-2xl text-[16px] font-semibold text-[#0a0a0a] leading-[20px]">
              See all reviews
            </button>
          </section>

          {/* About */}
          <section ref={aboutRef} className="flex flex-col gap-6">
            <h2 className="text-[20px] font-bold text-[#0a0a0a] leading-[26px]">About</h2>
            <MapPlaceholder />

            <div className="flex gap-2">
              <button className="flex-1 flex items-center justify-center gap-2 py-3 bg-[#f5f5f5] rounded-2xl text-[14px] font-semibold text-[#0a0a0a] leading-[18px]">
                <MapPinIcon />
                Open on maps
              </button>
              <button className="flex-1 flex items-center justify-center gap-2 py-3 bg-[#f5f5f5] rounded-2xl text-[14px] font-semibold text-[#0a0a0a] leading-[18px]">
                <PhoneIcon />
                Call
              </button>
            </div>

            <div className="flex flex-col">
              <div className="flex items-center justify-between py-4 border-b border-[rgba(0,0,0,0.05)]">
                <div className="flex items-center gap-4">
                  <div className="w-8 h-8 bg-[#f5f5f5] rounded-lg flex items-center justify-center shrink-0">
                    <SignpostIcon />
                  </div>
                  <div className="flex flex-col gap-0.5">
                    <span className="text-[14px] font-medium text-[#0a0a0a] leading-[20px]">{details.address}</span>
                    <span className="text-[12px] font-medium text-[#737373] leading-[18px]">{details.neighborhood}</span>
                  </div>
                </div>
                <button aria-label="Copy address" className="ml-2 shrink-0">
                  <CopyIcon />
                </button>
              </div>

              <div className="flex items-center justify-between py-4 border-b border-[rgba(0,0,0,0.05)]">
                <div className="flex items-center gap-4">
                  <div className="w-8 h-8 bg-[#f5f5f5] rounded-lg flex items-center justify-center shrink-0">
                    <ClockIcon />
                  </div>
                  <span className="text-[14px] leading-[20px]">
                    <span className={`font-medium ${details.isOpen ? "text-[#0a0a0a]" : "text-[#ef4444]"}`}>
                      {details.isOpen ? "Open" : "Closed"}
                    </span>
                    <span className="font-medium text-[#737373]">・{details.hours}</span>
                  </span>
                </div>
                <button aria-label="See all hours" className="ml-2 shrink-0">
                  <ChevronDownIcon />
                </button>
              </div>
            </div>

            <button className="w-full flex items-center justify-center gap-2 py-4 rounded-2xl border-2 border-[rgba(0,0,0,0.06)] text-[16px] font-semibold text-[#0a0a0a] leading-[20px]">
              <FlagIcon />
              Report issue
            </button>
          </section>

        </div>

      </div>
      <BottomTabBar />
    </>
  );
}
