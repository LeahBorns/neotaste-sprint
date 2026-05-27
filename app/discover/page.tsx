"use client";

import { useState, useEffect, useRef, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { hasFriends } from "@/app/lib/friends-store";
import { StatusBar } from "@/app/components/StatusBar";
import { BottomTabBar } from "@/app/components/BottomTabBar";
import {
  type Deal,
  type SceneRestaurant,
  LATE_NIGHT_SCENE,
  BURGER_SCENE,
  BRUNCH_SCENE,
  ALL_RESTAURANTS,
  RESTAURANT_DETAILS,
} from "@/app/lib/data";

// ─── Icons ────────────────────────────────────────────────────────────────────

function StarIcon() {
  return (
    <svg width="11" height="11" viewBox="0 0 12 12" fill="none" className="shrink-0">
      <path d="M6 1L7.5 4.2L11 4.6L8.5 7L9.1 10.5L6 8.8L2.9 10.5L3.5 7L1 4.6L4.5 4.2L6 1Z" fill="#FCD413" />
    </svg>
  );
}

function HeartIcon({ filled }: { filled: boolean }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <path
        d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"
        fill={filled ? "#ef4444" : "none"}
        stroke={filled ? "#ef4444" : "white"}
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function DealChip({ label, variant }: Deal) {
  return (
    <span
      className="inline-flex items-center px-2 py-1 rounded-full text-[11px] font-semibold leading-4 shrink-0 whitespace-nowrap text-[#0a0a0a]"
      style={{ backgroundColor: variant === "green" ? "#53f293" : "#fff592" }}
    >
      {label}
    </span>
  );
}

function FriendBadge({ text, avatar }: { text: string; avatar?: string }) {
  return (
    <div
      className="self-start inline-flex items-center gap-1.5 px-1.5 py-0.5 rounded-full text-[11px] font-medium text-[#0a0a0a] whitespace-nowrap overflow-hidden"
      style={{ border: "1px solid #3ee380", backgroundColor: "#d8ffe7" }}
    >
      {avatar && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={avatar} alt="" className="w-[18px] h-[18px] rounded-full object-cover shrink-0" />
      )}
      {text}
    </div>
  );
}

function CommunityBadge({ text }: { text: string }) {
  return (
    <div className="self-start inline-flex px-2 py-0.5 bg-[#dff0ff] border border-[#069af1] rounded-full text-[11px] font-medium text-[#0a0a0a] whitespace-nowrap">
      {text}
    </div>
  );
}

// ─── Map ─────────────────────────────────────────────────────────────────────

const PINS = [
  [52,38],[78,62],[112,44],[148,55],[182,38],[215,58],[248,40],[282,62],[318,44],[352,60],
  [42,98],[88,88],[128,102],[165,90],[200,105],[235,92],[270,108],[308,96],[345,88],[372,105],
  [58,148],[95,138],[135,155],[172,142],[208,158],[245,140],[280,152],[315,138],[355,155],
  [48,198],[92,188],[132,205],[168,195],[205,208],[242,195],[278,205],[312,192],[350,208],
  [62,252],[105,242],[145,258],[182,248],[218,260],[255,248],[292,258],[328,242],[362,258],
  [72,305],[108,295],[148,308],[185,300],[222,312],[258,298],[295,308],[332,295],[365,308],
] as [number, number][];

function MapBackground() {
  return (
    <svg
      width="100%"
      height="100%"
      viewBox="0 0 390 520"
      preserveAspectRatio="xMidYMid slice"
      className="absolute inset-0"
    >
      {/* Base */}
      <rect width="390" height="520" fill="#e4dfd5" />

      {/* Park areas */}
      <rect x="14" y="66" width="86" height="54" rx="4" fill="#c9d89e" opacity="0.85" />
      <rect x="240" y="155" width="58" height="42" rx="4" fill="#c9d89e" opacity="0.75" />
      <rect x="298" y="270" width="74" height="62" rx="4" fill="#c9d89e" opacity="0.7" />

      {/* Water */}
      <path d="M0 430 Q60 415 140 428 Q220 442 300 425 Q350 415 390 420 L390 520 L0 520Z" fill="#b6cedf" opacity="0.8" />

      {/* City blocks */}
      {[
        [110,18,46,30],[166,18,56,28],[232,16,50,32],[294,18,58,28],[360,16,28,32],
        [114,138,54,32],[178,140,52,30],[244,142,48,30],[308,140,58,30],
        [14,195,66,34],[98,196,54,32],[164,198,58,30],[234,198,52,32],[302,196,64,32],
        [14,248,60,30],[90,249,56,30],[160,248,62,30],[238,250,52,28],[304,248,68,30],
        [14,298,58,28],[86,298,60,28],[162,300,56,28],[232,298,54,28],[298,298,70,28],
        [14,348,62,28],[90,350,54,28],[160,348,58,28],[234,348,52,26],[300,350,68,26],
        [14,396,60,26],[88,396,56,26],[158,396,60,26],[232,396,54,26],[298,398,60,24],
      ].map(([x,y,w,h],i) => (
        <rect key={i} x={x} y={y} width={w} height={h} rx="2" fill="#dbd6cc" />
      ))}

      {/* Main horizontal streets */}
      <rect x="0" y="126" width="390" height="9" fill="#eeebe3" />
      <rect x="0" y="186" width="390" height="8" fill="#eeebe3" />
      <rect x="0" y="240" width="390" height="7" fill="#eeebe3" />
      <rect x="0" y="290" width="390" height="7" fill="#eeebe3" />
      <rect x="0" y="340" width="390" height="6" fill="#eeebe3" />
      <rect x="0" y="388" width="390" height="6" fill="#eeebe3" />
      <rect x="0" y="422" width="390" height="5" fill="#eeebe3" />

      {/* Secondary horizontal */}
      <rect x="0" y="56" width="390" height="5" fill="#eae6de" />
      <rect x="0" y="100" width="390" height="4" fill="#eae6de" />
      <rect x="0" y="170" width="390" height="4" fill="#eae6de" />
      <rect x="0" y="216" width="390" height="4" fill="#eae6de" />
      <rect x="0" y="268" width="390" height="4" fill="#eae6de" />
      <rect x="0" y="318" width="390" height="4" fill="#eae6de" />
      <rect x="0" y="368" width="390" height="3" fill="#eae6de" />

      {/* Main vertical streets */}
      <rect x="102" y="0" width="9" height="520" fill="#eeebe3" />
      <rect x="215" y="0" width="9" height="520" fill="#eeebe3" />
      <rect x="324" y="0" width="8" height="520" fill="#eeebe3" />

      {/* Secondary vertical */}
      <rect x="56" y="0" width="5" height="520" fill="#eae6de" />
      <rect x="156" y="0" width="4" height="520" fill="#eae6de" />
      <rect x="170" y="0" width="4" height="520" fill="#eae6de" />
      <rect x="268" y="0" width="5" height="520" fill="#eae6de" />
      <rect x="380" y="0" width="4" height="520" fill="#eae6de" />

      {/* Diagonal road */}
      <path d="M0 155 Q85 140 115 126 Q145 112 200 108 Q260 104 324 100 Q356 98 390 92" stroke="#eeebe3" strokeWidth="7" fill="none" />
      <path d="M0 290 Q55 278 102 268 Q150 258 195 260 Q240 262 324 255 Q356 252 390 248" stroke="#eae6de" strokeWidth="5" fill="none" />

      {/* Pins */}
      {PINS.map(([x, y], i) => (
        <g key={i} transform={`translate(${x - 8} ${y - 20})`}>
          <path d="M8 0C3.58 0 0 3.58 0 8C0 13.5 8 20 8 20C8 20 16 13.5 16 8C16 3.58 12.42 0 8 0Z" fill="#53f293" stroke="white" strokeWidth="1.2" />
          <circle cx="8" cy="8" r="3" fill="white" />
        </g>
      ))}
    </svg>
  );
}

// ─── Parameterized green highlight cards ─────────────────────────────────────

function SceneHighlightCard({
  scene,
  restaurants,
  isNewScene = false,
  subtitle,
}: {
  scene: { id: string; title: string; restaurants: SceneRestaurant[] };
  restaurants: SceneRestaurant[];
  isNewScene?: boolean;
  subtitle: string;
}) {
  const router = useRouter();
  return (
    <div className="bg-[#11301d] rounded-2xl overflow-hidden">
      <div className="px-3 pt-3 pb-2 flex flex-col gap-1.5">
        {isNewScene ? (
          <span
            className="self-start px-2 py-0.5 rounded-full text-[11px] font-semibold shrink-0"
            style={{ border: "1px solid #fff592", color: "#fff592", backgroundColor: "rgba(255,245,146,0.08)" }}
          >
            New Scene Match
          </span>
        ) : (
          <div className="self-start inline-flex px-2 py-0.5 bg-[#dff0ff] border border-[#069af1] rounded-full text-[11px] font-medium text-[#0a0a0a] whitespace-nowrap">
            Community pick
          </div>
        )}
        <div>
          <p className="text-[16px] font-bold text-[#fefefe] leading-[22px]">{scene.title}</p>
          <p className="text-[12px] font-medium" style={{ color: "rgba(254,254,254,0.65)" }}>{subtitle}</p>
        </div>
      </div>
      {restaurants.map((r, i) => (
        <div key={r.id}>
          {i > 0 && <div className="mx-3 h-px" style={{ backgroundColor: "rgba(255,255,255,0.08)" }} />}
          <button onClick={() => router.push(`/restaurant/${r.id}`)} className="px-3 py-2.5 flex gap-3 w-full text-left">
            <div className="w-24 h-24 rounded-xl overflow-hidden shrink-0 bg-[#1d5734]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={r.image} alt={r.name} className="w-full h-full object-cover" />
            </div>
            <div className="flex flex-col gap-1.5 flex-1 min-w-0">
              {r.badge && (
                <div className="self-start inline-flex px-2 py-0.5 bg-[#dff0ff] border border-[#069af1] rounded-full text-[11px] font-medium text-[#0a0a0a] whitespace-nowrap">
                  {r.badge}
                </div>
              )}
              <div className="flex flex-col gap-0.5">
                <p className="text-[14px] font-bold text-[#fefefe] leading-[20px] truncate">{r.name}</p>
                <div className="flex items-center gap-1">
                  <StarIcon />
                  <span className="text-[14px] font-medium" style={{ color: "rgba(254,254,254,0.7)" }}>{r.rating}</span>
                  <span style={{ color: "rgba(254,254,254,0.35)" }}>·</span>
                  <span className="text-[14px] font-medium truncate" style={{ color: "rgba(254,254,254,0.7)" }}>{RESTAURANT_DETAILS[r.id]?.category ?? ""}</span>
                  <span style={{ color: "rgba(254,254,254,0.35)" }}>·</span>
                  <span className="text-[14px] font-medium shrink-0" style={{ color: "rgba(254,254,254,0.7)" }}>{r.distance}</span>
                </div>
              </div>
              <div className="flex gap-1 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                {r.deals.map((d) => <DealChip key={d.label} label={d.label} variant={d.variant} />)}
              </div>
            </div>
          </button>
        </div>
      ))}
      <div className="mx-3 h-px" style={{ backgroundColor: "rgba(255,255,255,0.08)" }} />
      <button onClick={() => router.push(`/scenes/${scene.id}`)} className="w-full py-3 text-center">
        <span className="text-[12px] font-medium" style={{ color: "rgba(254,254,254,0.65)" }}>
          See all {scene.restaurants.length} restaurants in this scene
        </span>
      </button>
    </div>
  );
}

function FriendHighlightCardItem({
  restaurantId,
  heroImage,
  quote,
  friendName,
  friendAvatar,
  date,
  badgeLabel,
}: {
  restaurantId: string;
  heroImage: string;
  quote: string;
  friendName: string;
  friendAvatar: string;
  date: string;
  badgeLabel: string;
}) {
  const router = useRouter();
  const restaurant = ALL_RESTAURANTS.find((r) => r.id === restaurantId);
  const details = RESTAURANT_DETAILS[restaurantId];
  if (!restaurant) return null;
  return (
    <div className="bg-[#11301d] rounded-2xl overflow-hidden">
      {/* Photo bleed header */}
      <div className="relative h-[138px] overflow-hidden">
        <div className="absolute top-[-12px] right-0 w-[160px] h-[175px]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={heroImage} alt="" className="w-full h-full object-cover" />
        </div>
        <div className="absolute inset-0" style={{ background: "linear-gradient(to right, #11301d 52%, rgba(17,48,29,0.88) 68%, rgba(17,48,29,0) 100%)" }} />
        <div className="absolute inset-0 px-3 flex flex-col justify-center gap-2">
          <span
            className="self-start px-2 py-0.5 rounded-full text-[12px] font-semibold text-[#fefefe] shrink-0 whitespace-nowrap"
            style={{ border: "1px solid #53f293", backgroundColor: "rgba(83,242,147,0.2)" }}
          >
            Friend · Amongst Friends
          </span>
          <p className="text-[14px] font-bold text-[#fefefe] leading-[20px] max-w-[200px]">&ldquo;{quote}&rdquo;</p>
          <div className="flex items-center gap-1.5">
            <div className="w-[18px] h-[18px] rounded-full overflow-hidden shrink-0">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={friendAvatar} alt="" className="w-full h-full object-cover" />
            </div>
            <span className="text-[12px] font-medium text-[#fefefe]">{friendName}</span>
            <span className="text-[12px] font-medium" style={{ color: "rgba(254,254,254,0.5)" }}>·</span>
            <span className="text-[12px] font-medium" style={{ color: "rgba(254,254,254,0.65)" }}>{date}</span>
          </div>
        </div>
      </div>
      <div className="h-px" style={{ backgroundColor: "rgba(255,255,255,0.08)" }} />
      {/* Restaurant row */}
      <button onClick={() => router.push(`/restaurant/${restaurantId}`)} className="w-full px-3 py-2.5 flex gap-3 text-left">
        <div className="w-24 h-24 rounded-xl overflow-hidden shrink-0 bg-[#1d5734]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={heroImage} alt={restaurant.name} className="w-full h-full object-cover" />
        </div>
        <div className="flex flex-col gap-1.5 flex-1 min-w-0">
          <div
            className="self-start inline-flex items-center gap-1.5 px-1.5 py-0.5 rounded-full text-[11px] font-medium text-[#0a0a0a] whitespace-nowrap shrink-0"
            style={{ border: "1px solid #3ee380", backgroundColor: "#d8ffe7" }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={friendAvatar} alt="" className="w-[18px] h-[18px] rounded-full object-cover shrink-0" />
            {badgeLabel}
          </div>
          <div className="flex flex-col gap-0.5">
            <p className="text-[14px] font-bold text-[#fefefe] leading-[20px] truncate">{restaurant.name}</p>
            <div className="flex items-center gap-1">
              <StarIcon />
              <span className="text-[14px] font-medium" style={{ color: "rgba(254,254,254,0.7)" }}>{restaurant.rating}</span>
              <span style={{ color: "rgba(254,254,254,0.35)" }}>·</span>
              <span className="text-[14px] font-medium truncate" style={{ color: "rgba(254,254,254,0.7)" }}>{details?.category ?? ""}</span>
              <span style={{ color: "rgba(254,254,254,0.35)" }}>·</span>
              <span className="text-[14px] font-medium shrink-0" style={{ color: "rgba(254,254,254,0.7)" }}>{restaurant.distance}</span>
            </div>
          </div>
          <div className="flex gap-1 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {restaurant.deals.map((d) => <DealChip key={d.label} label={d.label} variant={d.variant} />)}
          </div>
        </div>
      </button>
    </div>
  );
}

// ─── Scene card ───────────────────────────────────────────────────────────────

function SceneCard({
  restaurant,
  isFavourited,
  onToggleFavourite,
  friendsAdded,
}: {
  restaurant: SceneRestaurant;
  isFavourited: boolean;
  onToggleFavourite: () => void;
  friendsAdded: boolean;
}) {
  const router = useRouter();
  return (
    <div
      onClick={() => router.push(`/restaurant/${restaurant.id}`)}
      className="relative flex flex-col gap-2 w-[248px] shrink-0 text-left cursor-pointer"
    >
      <div className="relative h-[175px] rounded-2xl overflow-hidden bg-[#f0f0f0]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={restaurant.image} alt={restaurant.name} className="w-full h-full object-cover" />
        {friendsAdded && restaurant.friendBadge && (
          <div
            className="absolute top-2.5 left-2 inline-flex items-center gap-1.5 px-1.5 py-0.5 rounded-full text-[11px] font-medium text-[#0a0a0a] whitespace-nowrap max-w-[calc(100%-12px)] overflow-hidden z-10"
            style={{ border: "1px solid #3ee380", backgroundColor: "#d8ffe7" }}
          >
            {restaurant.friendAvatar && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={restaurant.friendAvatar} alt="" className="w-[18px] h-[18px] rounded-full object-cover shrink-0" />
            )}
            {restaurant.friendBadge}
          </div>
        )}
        {!friendsAdded && restaurant.badge && (
          <div className="absolute top-2.5 left-2 inline-flex px-2 py-0.5 bg-[#dff0ff] border border-[#069af1] rounded-full text-[11px] font-medium text-[#0a0a0a] whitespace-nowrap max-w-[calc(100%-12px)] overflow-hidden z-10">
            {restaurant.badge}
          </div>
        )}
        <button
          onClick={(e) => { e.stopPropagation(); onToggleFavourite(); }}
          className="absolute bottom-2 right-2 w-7 h-7 flex items-center justify-center"
          aria-label={isFavourited ? "Remove from favourites" : "Add to favourites"}
        >
          <HeartIcon filled={isFavourited} />
        </button>
      </div>
      <div className="flex flex-col gap-0.5">
        <p className="text-[14px] font-bold text-[#1c1d28] truncate leading-[20px]">{restaurant.name}</p>
        <div className="flex items-center gap-1 text-[14px] font-medium text-[rgba(28,29,40,0.6)]">
          <StarIcon />
          <span>{restaurant.rating}</span>
          <span>({restaurant.reviews})</span>
          <span className="w-px h-3 bg-[rgba(28,29,40,0.2)] mx-0.5 shrink-0" />
          <span>{restaurant.distance}</span>
        </div>
      </div>
      <div className="flex gap-1 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden shrink-0">
        {restaurant.deals.map((deal) => <DealChip key={deal.label} label={deal.label} variant={deal.variant} />)}
      </div>
    </div>
  );
}

// ─── Restaurant list item (plain map mode) ────────────────────────────────────

function MapListItem({
  restaurant,
  isFavourited,
  onToggleFavourite,
  friendsAdded,
  isLast,
}: {
  restaurant: SceneRestaurant;
  isFavourited: boolean;
  onToggleFavourite: () => void;
  friendsAdded: boolean;
  isLast: boolean;
}) {
  const router = useRouter();
  const details = RESTAURANT_DETAILS[restaurant.id];
  return (
    <>
      <div
        onClick={() => router.push(`/restaurant/${restaurant.id}`)}
        className="px-4 py-3 flex gap-3 w-full text-left cursor-pointer"
      >
        {/* Image */}
        <div className="relative w-[108px] h-[108px] rounded-2xl overflow-hidden shrink-0 bg-[#f0f0f0]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={restaurant.image} alt={restaurant.name} className="w-full h-full object-cover" />
          <button
            onClick={(e) => { e.stopPropagation(); onToggleFavourite(); }}
            className="absolute top-2 right-2 w-6 h-6 flex items-center justify-center"
            aria-label={isFavourited ? "Remove" : "Save"}
          >
            <HeartIcon filled={isFavourited} />
          </button>
        </div>
        {/* Content */}
        <div className="flex flex-col gap-1 flex-1 min-w-0 pt-1">
          {friendsAdded && restaurant.friendBadge
            ? <FriendBadge text={restaurant.friendBadge} avatar={restaurant.friendAvatar} />
            : restaurant.badge && <CommunityBadge text={restaurant.badge} />
          }
          <p className="text-[14px] font-semibold text-[#0a0a0a] leading-[20px] truncate">{restaurant.name}</p>
          <p className="text-[13px] font-medium text-[#737373] leading-[18px] truncate">{details?.category ?? ""}</p>
          <div className="flex items-center gap-1 text-[13px] font-medium text-[#737373]">
            <StarIcon />
            <span>{restaurant.rating}</span>
            <span>({restaurant.reviews})</span>
            <span className="w-px h-3 bg-[rgba(28,29,40,0.15)] mx-0.5 shrink-0" />
            <span>{restaurant.distance}</span>
          </div>
          <div className="flex gap-1 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden mt-0.5">
            {restaurant.deals.map((d) => <DealChip key={d.label} label={d.label} variant={d.variant} />)}
          </div>
        </div>
      </div>
      {!isLast && <div className="mx-4 h-px bg-[rgba(28,29,40,0.08)]" />}
    </>
  );
}

// ─── Bottom sheet ─────────────────────────────────────────────────────────────

const PEEK_HEIGHT = 224;

type Snap = "peek" | "full";

function BottomSheet({
  snap,
  setSnap,
  tasteScenesActive,
  friendsAdded,
  favouriteIds,
  onToggleFavourite,
  containerHeight,
}: {
  snap: Snap;
  setSnap: (s: Snap) => void;
  tasteScenesActive: boolean;
  friendsAdded: boolean;
  favouriteIds: string[];
  onToggleFavourite: (id: string) => void;
  containerHeight: number;
}) {
  const [isDragging, setIsDragging] = useState(false);
  const [dragDelta, setDragDelta] = useState(0);
  const startYRef = useRef(0);
  const [sceneFilter, setSceneFilter] = useState<"all" | "breakfast" | "late-night" | "cafe">("all");
  const isFull = snap === "full";

  const peekTranslate = containerHeight > 0 ? containerHeight - PEEK_HEIGHT : 520;
  const baseTranslate = isFull ? 0 : peekTranslate;

  const clampedDelta = isDragging
    ? Math.max(-baseTranslate, Math.min(peekTranslate - baseTranslate, dragDelta))
    : 0;
  const translateY = baseTranslate + clampedDelta;

  function onPointerDown(e: React.PointerEvent) {
    setIsDragging(true);
    startYRef.current = e.clientY;
    setDragDelta(0);
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  }

  function onPointerMove(e: React.PointerEvent) {
    if (!isDragging) return;
    setDragDelta(e.clientY - startYRef.current);
  }

  function onPointerUp(e: React.PointerEvent) {
    if (!isDragging) return;
    setIsDragging(false);
    const delta = e.clientY - startYRef.current;
    if (snap === "peek" && delta < -60) setSnap("full");
    else if (snap === "full" && delta > 60) setSnap("peek");
    setDragDelta(0);
  }

  // All highlight entries; friend cards are filtered out when friendsAdded=false
  const ALL_HIGHLIGHTS = [
    { key: "friend-ottos",   tag: "late-night", type: "friend" as const, restaurantId: "ottos-burger",   heroImage: "/images/burger-restaurant-1.jpg", quote: "Best burger I've had yet! Get one now",                     friendName: "Tina",  friendAvatar: "/images/avatar-1.jpg", date: "May 15, 2026", badgeLabel: "Tina's top pick" },
    { key: "scene-late",     tag: "late-night", type: "scene"  as const, scene: LATE_NIGHT_SCENE, restaurants: LATE_NIGHT_SCENE.restaurants.slice(3), isNewScene: true,  subtitle: "Based on top reviews from your community" },
    { key: "friend-peter",   tag: "late-night", type: "friend" as const, restaurantId: "peter-pane",     heroImage: "/images/burger-restaurant-2.jpg", quote: "Best spot for a late night craving, trust me",              friendName: "Marco", friendAvatar: "/images/avatar-2.jpg", date: "May 8, 2026",  badgeLabel: "Marco's pick" },
    { key: "scene-burger",   tag: "burger",     type: "scene"  as const, scene: BURGER_SCENE,            restaurants: BURGER_SCENE.restaurants.slice(0, 2),             isNewScene: false, subtitle: "Trending with burger lovers nearby" },
    { key: "friend-camping", tag: "breakfast",  type: "friend" as const, restaurantId: "camping-coffee", heroImage: "/images/brunch-restaurant-2.jpg",  quote: "Perfect Sunday morning spot, the coffee is incredible",    friendName: "Tina",  friendAvatar: "/images/avatar-1.jpg", date: "May 3, 2026",  badgeLabel: "Tina tried this" },
    { key: "scene-brunch",   tag: "breakfast",  type: "scene"  as const, scene: BRUNCH_SCENE,            restaurants: BRUNCH_SCENE.restaurants.slice(0, 2),             isNewScene: false, subtitle: "Popular with brunch lovers near you" },
  ];

  const visibleHighlights = ALL_HIGHLIGHTS.filter((h) => {
    if (h.type === "friend" && !friendsAdded) return false;
    if (sceneFilter === "all") return true;
    if (sceneFilter === "cafe") return h.tag === "breakfast";
    return h.tag === sceneFilter;
  });

  const allRestaurants = ALL_RESTAURANTS;

  return (
    <div
      className="absolute bottom-0 left-0 right-0 flex flex-col bg-[#fefefe] rounded-t-[24px] shadow-[0_-4px_32px_rgba(0,0,0,0.12)]"
      style={{
        height: containerHeight > 0 ? containerHeight : "100%",
        transform: `translateY(${translateY}px)`,
        transition: isDragging ? "none" : "transform 0.32s cubic-bezier(0.32,0.72,0,1)",
        willChange: "transform",
      }}
    >
      {/* Drag handle */}
      <div
        className="flex-none cursor-grab active:cursor-grabbing select-none touch-none"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
      >
        <div className="flex flex-col items-center gap-3 pt-2.5 pb-1">
          <div className="w-10 h-1 rounded-full bg-[rgba(0,0,0,0.18)]" />
          <div className="w-full flex items-center justify-between px-4">
            <h2 className="text-[20px] font-bold text-[#0a0a0a] leading-[26px]">
              {tasteScenesActive ? "Scope the scene" : "Restaurants nearby"}
            </h2>
            {isFull && (
              <button
                onPointerDown={(e) => e.stopPropagation()}
                onClick={() => setSnap("peek")}
                className="w-8 h-8 flex items-center justify-center rounded-full bg-[#f0f0f0]"
                aria-label="Close"
              >
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M1 1L13 13M13 1L1 13" stroke="#0a0a0a" strokeWidth="1.8" strokeLinecap="round" />
                </svg>
              </button>
            )}
          </div>
        </div>

        {/* Scene filter chips (Taste Scenes mode only) */}
        {tasteScenesActive && (
          <div className="overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden px-4 pb-3">
            <div className="flex gap-2 flex-nowrap">
              {(
                [
                  { id: "all", label: "All Scenes" },
                  { id: "breakfast", label: "🍳 Breakfast" },
                  { id: "late-night", label: "🌙 Late Night" },
                  { id: "cafe", label: "☕️ Café" },
                ] as { id: typeof sceneFilter; label: string }[]
              ).map((f) => (
                <button
                  key={f.id}
                  onPointerDown={(e) => e.stopPropagation()}
                  onClick={() => setSceneFilter(f.id)}
                  className={`flex items-center gap-1.5 px-3 py-2 rounded-2xl border shrink-0 text-[13px] font-semibold leading-[18px] whitespace-nowrap ${
                    sceneFilter === f.id
                      ? "bg-[#0a0a0a] border-[#0a0a0a] text-[#fefefe]"
                      : "bg-[#fefefe] border-[rgba(0,0,0,0.1)] text-[#0a0a0a]"
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Scrollable content */}
      <div className="flex-1 overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {tasteScenesActive ? (
          <div className="flex flex-col gap-4 px-4 pb-6 pt-1">
            {visibleHighlights.map((h) =>
              h.type === "friend" ? (
                <FriendHighlightCardItem
                  key={h.key}
                  restaurantId={h.restaurantId}
                  heroImage={h.heroImage}
                  quote={h.quote}
                  friendName={h.friendName}
                  friendAvatar={h.friendAvatar}
                  date={h.date}
                  badgeLabel={h.badgeLabel}
                />
              ) : (
                <SceneHighlightCard
                  key={h.key}
                  scene={h.scene}
                  restaurants={h.restaurants}
                  isNewScene={h.isNewScene}
                  subtitle={h.subtitle}
                />
              )
            )}
            {visibleHighlights.length === 0 && (
              <div className="py-12 text-center">
                <p className="text-[14px] font-medium text-[#737373]">No highlights for this filter yet.</p>
              </div>
            )}
          </div>
        ) : (
          /* Plain restaurant list */
          <div className="flex flex-col">
            {allRestaurants.map((r, i) => (
              <MapListItem
                key={r.id}
                restaurant={r}
                isFavourited={favouriteIds.includes(r.id)}
                onToggleFavourite={() => onToggleFavourite(r.id)}
                friendsAdded={friendsAdded}
                isLast={i === allRestaurants.length - 1}
              />
            ))}
          </div>
        )}
      </div>

      {/* Map view sticky footer — only when full */}
      {isFull && (
        <div className="flex-none px-4 py-3 border-t border-[rgba(0,0,0,0.06)]">
          <button
            onClick={() => setSnap("peek")}
            className="w-full flex items-center justify-center gap-2 py-3.5 rounded-2xl bg-[#0a0a0a] text-[14px] font-semibold text-[#fefefe]"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path d="M12 2C8.69 2 6 4.69 6 8C6 12.5 12 22 12 22S18 12.5 18 8C18 4.69 15.31 2 12 2Z" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx="12" cy="8" r="2.2" stroke="white" strokeWidth="1.4" />
            </svg>
            Map view
          </button>
        </div>
      )}
    </div>
  );
}

// ─── Top filter chips ─────────────────────────────────────────────────────────

function ChevronDownIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
      <path d="M3 4.5L6 7.5L9 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function SlidersIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
      <line x1="1" y1="2.5" x2="11" y2="2.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
      <circle cx="3.5" cy="2.5" r="1.3" fill="currentColor" />
      <line x1="1" y1="6" x2="11" y2="6" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
      <circle cx="8.5" cy="6" r="1.3" fill="currentColor" />
      <line x1="1" y1="9.5" x2="11" y2="9.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
      <circle cx="3.5" cy="9.5" r="1.3" fill="currentColor" />
    </svg>
  );
}

function TasteScenesIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
      <path d="M6 1L7.2 4.2L10.5 4.5L8.2 6.5L8.9 9.8L6 8.1L3.1 9.8L3.8 6.5L1.5 4.5L4.8 4.2L6 1Z" fill="currentColor" />
    </svg>
  );
}

// ─── Main page ────────────────────────────────────────────────────────────────

function DiscoverContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initScenes = searchParams.get("scenes") === "1";

  const containerRef = useRef<HTMLDivElement>(null);
  const [containerH, setContainerH] = useState(0);

  const [tasteScenesActive, setTasteScenesActive] = useState(initScenes);
  const [snap, setSnap] = useState<Snap>(initScenes ? "full" : "peek");
  const [friendsAdded, setFriendsAdded] = useState(false);
  const [favouriteIds, setFavouriteIds] = useState<string[]>([]);

  useEffect(() => {
    setFriendsAdded(hasFriends());
  }, []);

  useEffect(() => {
    if (!containerRef.current) return;
    const observer = new ResizeObserver(([entry]) => {
      setContainerH(entry.contentRect.height);
    });
    observer.observe(containerRef.current);
    setContainerH(containerRef.current.clientHeight);
    return () => observer.disconnect();
  }, []);

  function toggleFavourite(id: string) {
    setFavouriteIds((prev) => prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]);
  }

  function handleTasteScenesToggle() {
    const next = !tasteScenesActive;
    setTasteScenesActive(next);
    setSnap(next ? "full" : "peek");
  }

  const peekHeight = containerH > 0 ? containerH - (containerH - 224) : 224;

  return (
    <>
      <StatusBar />

      {/* Map container — flex-1, relative for absolute children */}
      <div ref={containerRef} className="relative flex-1 overflow-hidden bg-[#e4dfd5]">

        {/* Map background */}
        <MapBackground />

        {/* Search bar + top filter chips overlay — hidden when sheet is full */}
        <div
          className={`absolute top-0 left-0 right-0 z-10 transition-opacity duration-300 ${
            snap === "full" ? "opacity-0 pointer-events-none" : "opacity-100"
          }`}
        >
          {/* Search bar */}
          <div className="px-4 py-2">
            <div className="flex items-center gap-2 px-4 py-3 rounded-2xl bg-[#fefefe] shadow-[0_2px_12px_rgba(0,0,0,0.1)]">
              <svg width="16" height="16" viewBox="0 0 18 18" fill="none" className="shrink-0">
                <circle cx="8" cy="8" r="5.5" stroke="#737373" strokeWidth="1.5" />
                <path d="M12.5 12.5L16 16" stroke="#737373" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
              <span className="text-[14px] font-medium text-[#737373] leading-[20px]">Search deals &amp; more</span>
            </div>
          </div>

          {/* Top filter chips */}
          <div className="overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <div className="flex gap-2 px-4 pb-2 flex-nowrap">
              {/* Taste Scenes — always dark brand color, opacity signals inactive */}
              <button
                onClick={handleTasteScenesToggle}
                className="flex items-center gap-1.5 px-3 py-2 rounded-2xl border border-[#0a0a0a] bg-[#0a0a0a] shrink-0 text-[13px] font-semibold leading-[18px] whitespace-nowrap text-[#fefefe] shadow-[0_1px_4px_rgba(0,0,0,0.08)] transition-opacity duration-200"
                style={{ opacity: tasteScenesActive ? 1 : 0.5 }}
              >
                <TasteScenesIcon />
                Taste Scenes
              </button>

              <button className="flex items-center gap-1.5 px-3 py-2 rounded-2xl border border-[rgba(0,0,0,0.1)] bg-[#fefefe] shrink-0 shadow-[0_1px_4px_rgba(0,0,0,0.08)]">
                <SlidersIcon />
                <span className="text-[13px] font-semibold text-[#0a0a0a] leading-[18px] whitespace-nowrap">Filters</span>
                <ChevronDownIcon />
              </button>

              {["Now", "Cuisine", "Sort"].map((label) => (
                <button key={label} className="flex items-center gap-1.5 px-3 py-2 rounded-2xl border border-[rgba(0,0,0,0.1)] bg-[#fefefe] shrink-0 shadow-[0_1px_4px_rgba(0,0,0,0.08)]">
                  <span className="text-[13px] font-semibold text-[#0a0a0a] leading-[18px] whitespace-nowrap">{label}</span>
                  <ChevronDownIcon />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Locate me button — hidden when full */}
        <button
          className={`absolute right-4 z-10 w-12 h-12 rounded-full bg-[#fefefe] shadow-[0_2px_12px_rgba(0,0,0,0.15)] flex items-center justify-center transition-opacity duration-300 ${snap === "full" ? "opacity-0 pointer-events-none" : "opacity-100"}`}
          style={{ bottom: `${PEEK_HEIGHT + 16}px` }}
          aria-label="My location"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="3" fill="#0a0a0a" />
            <circle cx="12" cy="12" r="6" stroke="#0a0a0a" strokeWidth="1.6" />
            <path d="M12 2V6M12 18V22M2 12H6M18 12H22" stroke="#0a0a0a" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        </button>

        {/* Map view pill — visible above the sheet in peek state */}
        {snap === "peek" && (
          <button
            onClick={() => setSnap("full")}
            className="absolute left-1/2 -translate-x-1/2 z-10 flex items-center gap-2 px-5 py-3 rounded-full bg-[#0a0a0a] shadow-[0_4px_16px_rgba(0,0,0,0.25)] text-[13px] font-semibold text-[#fefefe] whitespace-nowrap"
            style={{ bottom: `${PEEK_HEIGHT + 16}px` }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
              <path d="M12 2C8.69 2 6 4.69 6 8C6 12.5 12 22 12 22S18 12.5 18 8C18 4.69 15.31 2 12 2Z" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx="12" cy="8" r="2.2" stroke="white" strokeWidth="1.4" />
            </svg>
            Scope the scene
          </button>
        )}

        {/* Bottom sheet */}
        <BottomSheet
          snap={snap}
          setSnap={setSnap}
          tasteScenesActive={tasteScenesActive}
          friendsAdded={friendsAdded}
          favouriteIds={favouriteIds}
          onToggleFavourite={toggleFavourite}
          containerHeight={containerH}
        />
      </div>

      <BottomTabBar />
    </>
  );
}

export default function DiscoverPage() {
  return (
    <Suspense fallback={null}>
      <DiscoverContent />
    </Suspense>
  );
}
