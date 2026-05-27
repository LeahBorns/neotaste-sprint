"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { hasFriends } from "@/app/lib/friends-store";
import { StatusBar } from "@/app/components/StatusBar";
import { BottomTabBar } from "@/app/components/BottomTabBar";
import { type SceneRestaurant, type Deal, ALL_SCENES } from "@/app/lib/data";

// ─── Atoms ───────────────────────────────────────────────────────────────────

function StarIcon() {
  return (
    <svg width="11" height="11" viewBox="0 0 12 12" fill="none" className="shrink-0">
      <path d="M6 1L7.5 4.2L11 4.6L8.5 7L9.1 10.5L6 8.8L2.9 10.5L3.5 7L1 4.6L4.5 4.2L6 1Z" fill="#FCD413" />
    </svg>
  );
}

function HeartIcon({ filled }: { filled: boolean }) {
  const path = "M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z";
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <path d={path} fill={filled ? "#ef4444" : "none"} stroke={filled ? "#ef4444" : "white"} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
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

// ─── Filter chips ─────────────────────────────────────────────────────────────

function ChevronDownIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
      <path d="M3 4.5L6 7.5L9 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function FilterChip({ icon, label, hasDropdown = false }: { icon: React.ReactNode; label: string; hasDropdown?: boolean }) {
  return (
    <button className="flex items-center gap-1.5 px-3 py-2 rounded-2xl border border-[rgba(0,0,0,0.1)] bg-[#fefefe] shrink-0">
      <span className="text-[#0a0a0a] flex items-center">{icon}</span>
      <span className="text-[13px] font-semibold text-[#0a0a0a] leading-[18px] whitespace-nowrap">{label}</span>
      {hasDropdown && <ChevronDownIcon />}
    </button>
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

function ClockIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
      <circle cx="6" cy="6" r="5" stroke="currentColor" strokeWidth="1.3" />
      <path d="M6 3.5V6L7.8 7.8" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function UtensilsIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
      <path d="M1 1V3.5M2.5 1V3.5M4 1V3.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
      <path d="M1 3.5C1 4.6 1.9 5.5 2.5 5.5C3.1 5.5 4 4.6 4 3.5M2.5 5.5V11" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M9.5 1C9.5 1 11 2.5 11 5C11 6 10.3 6.5 9.5 6.5V11" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function SortIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
      <path d="M3.5 1.5L1 4M3.5 1.5L6 4M3.5 1.5V9" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M8.5 10.5L11 8M8.5 10.5L6 8M8.5 10.5V3" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function BoltIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
      <path d="M6.8 1L2.5 6.5H6L5.2 11L9.5 5.5H6L6.8 1Z" fill="currentColor" />
    </svg>
  );
}

function TrophyIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
      <path d="M3 1.5H9V5.5C9 7.16 7.66 8.5 6 8.5C4.34 8.5 3 7.16 3 5.5V1.5Z" stroke="currentColor" strokeWidth="1.3" />
      <path d="M3 3H1.5C1.5 4.5 2.2 5.5 3 5.5M9 3H10.5C10.5 4.5 9.8 5.5 9 5.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
      <path d="M6 8.5V10.5M4 10.5H8" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}

// ─── Community badge ──────────────────────────────────────────────────────────

function CommunityBadge({ text }: { text: string }) {
  return (
    <div className="self-start inline-flex px-2 py-0.5 bg-[#dff0ff] border border-[#069af1] rounded-full text-[11px] font-medium text-[#0a0a0a] whitespace-nowrap">
      {text}
    </div>
  );
}

// ─── Restaurant list item ─────────────────────────────────────────────────────

function RestaurantListItem({
  restaurant,
  isFavourited,
  onToggleFavourite,
  onPress,
  friendsAdded,
}: {
  restaurant: SceneRestaurant;
  isFavourited: boolean;
  onToggleFavourite: () => void;
  onPress: () => void;
  friendsAdded: boolean;
}) {
  return (
    <div onClick={onPress} className="flex flex-col gap-2 w-full text-left cursor-pointer">
      <div className="flex items-center gap-3">
        {/* Image with heart overlay */}
        <div className="relative w-24 h-24 rounded-2xl overflow-hidden shrink-0 bg-[#f0f0f0]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={restaurant.image} alt={restaurant.name} className="w-full h-full object-cover" />
          <button
            onClick={(e) => { e.stopPropagation(); onToggleFavourite(); }}
            className="absolute top-2 right-1.5 w-6 h-6 flex items-center justify-center"
            aria-label={isFavourited ? "Remove from favourites" : "Add to favourites"}
          >
            <HeartIcon filled={isFavourited} />
          </button>
        </div>
        {/* Content */}
        <div className="flex flex-col gap-1.5 flex-1 min-w-0">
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
          <div className="flex flex-col gap-0.5">
            <p className="text-[14px] font-semibold text-[#0a0a0a] leading-[18px] truncate">
              {restaurant.name}
            </p>
            <div className="flex items-center gap-1 text-[14px] font-medium text-[#737373]">
              <StarIcon />
              <span>{restaurant.rating}</span>
              <span>({restaurant.reviews})</span>
              <span className="w-px h-3 bg-[rgba(28,29,40,0.15)] mx-0.5 shrink-0" />
              <span>{restaurant.distance}</span>
            </div>
          </div>
        </div>
      </div>
      {/* Deal chips */}
      <div className="flex gap-1 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {restaurant.deals.map((deal) => (
          <DealChip key={deal.label} label={deal.label} variant={deal.variant} />
        ))}
      </div>
    </div>
  );
}

// ─── Bottom Tab Bar ───────────────────────────────────────────────────────────

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function SceneListPage() {
  const params = useParams();
  const router = useRouter();
  const [favouriteIds, setFavouriteIds] = useState<string[]>([]);
  const [friendsAdded, setFriendsAdded] = useState(false);

  useEffect(() => {
    setFriendsAdded(hasFriends());
  }, []);

  const scene = ALL_SCENES.find((s) => s.id === params.id);

  function toggleFavourite(id: string) {
    setFavouriteIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  }

  if (!scene) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <p className="text-[14px] text-[#737373]">Scene not found.</p>
      </div>
    );
  }

  return (
    <>
      <StatusBar />

      {/* Header: back + title + filters */}
      <div className="shrink-0 flex flex-col gap-4 pb-4">
        {/* Back button */}
        <div className="px-4 pt-1">
          <button
            onClick={() => router.back()}
            className="w-11 h-11 flex items-center justify-center rounded-full bg-[#f5f5f5]"
            aria-label="Go back"
          >
            <svg width="10" height="17" viewBox="0 0 10 17" fill="none">
              <path d="M9 1L1.5 8.5L9 16" stroke="#0a0a0a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>

        {/* Title */}
        <h1 className="text-[28px] font-bold text-[#0a0a0a] leading-[34px] px-4">
          {scene.title}
        </h1>

        {/* Filter chips — horizontally scrollable */}
        <div className="overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <div className="flex gap-2 pl-4 pr-4 flex-nowrap">
            <FilterChip icon={<SlidersIcon />} label="Filters" hasDropdown />
            <FilterChip icon={<ClockIcon />} label="Now" />
            <FilterChip icon={<UtensilsIcon />} label="Cuisine" hasDropdown />
            <FilterChip icon={<SortIcon />} label="Sort" hasDropdown />
            <FilterChip icon={<BoltIcon />} label="Flash Deals" />
            <FilterChip icon={<TrophyIcon />} label="Loyalty" />
          </div>
        </div>
      </div>

      {/* Scrollable restaurant list */}
      <div className="flex-1 overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <div className="flex flex-col gap-6 px-4 pb-6">
          {scene.restaurants.map((r) => (
            <RestaurantListItem
              key={r.id}
              restaurant={r}
              isFavourited={favouriteIds.includes(r.id)}
              onToggleFavourite={() => toggleFavourite(r.id)}
              onPress={() => router.push(`/restaurant/${r.id}`)}
              friendsAdded={friendsAdded}
            />
          ))}
        </div>
      </div>

      <BottomTabBar />
    </>
  );
}
