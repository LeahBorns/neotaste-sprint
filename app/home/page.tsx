"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { hasFriends, setHasFriends } from "@/app/lib/friends-store";
import { StatusBar } from "@/app/components/StatusBar";
import { BottomTabBar } from "@/app/components/BottomTabBar";
import {
  type Deal,
  type SceneRestaurant,
  type Scene,
  LATE_NIGHT_SCENE,
  BURGER_SCENE,
  BRUNCH_SCENE,
  ALL_RESTAURANTS,
  RESTAURANT_DETAILS,
} from "@/app/lib/data";

// ─── Atoms ───────────────────────────────────────────────────────────────────

function StarIcon() {
  return (
    <svg width="11" height="11" viewBox="0 0 12 12" fill="none" className="shrink-0">
      <path
        d="M6 1L7.5 4.2L11 4.6L8.5 7L9.1 10.5L6 8.8L2.9 10.5L3.5 7L1 4.6L4.5 4.2L6 1Z"
        fill="#FCD413"
      />
    </svg>
  );
}

function HeartIcon({ filled, size = 18 }: { filled: boolean; size?: number }) {
  const path = "M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z";
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path
        d={path}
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

function AvatarStack({ avatars }: { avatars: string[] }) {
  return (
    <div className="flex items-center shrink-0">
      {avatars.map((src, i) => (
        <div
          key={src}
          className="w-7 h-7 rounded-full overflow-hidden border-2 border-white shrink-0"
          style={{ marginLeft: i > 0 ? -8 : 0, zIndex: avatars.length - i }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={src} alt="" className="w-full h-full object-cover" />
        </div>
      ))}
    </div>
  );
}

function SectionHeader({
  title,
  showAll = true,
  onShowAll,
}: {
  title: string;
  showAll?: boolean;
  onShowAll?: () => void;
}) {
  return (
    <div className="flex items-center justify-between px-4">
      <h2 className="text-[20px] font-bold text-[#1c1d28] leading-[30px]">{title}</h2>
      {showAll && (
        <button
          onClick={onShowAll}
          className="px-2 py-1 bg-[#f4f4f4] rounded-lg text-[12px] font-semibold text-[#1c1d28]"
        >
          Show all
        </button>
      )}
    </div>
  );
}

// ─── Navbar ──────────────────────────────────────────────────────────────────

function HomeNavBar() {
  return (
    <div className="flex items-center justify-between px-4 pb-2.5 shrink-0">
      <button className="flex items-center gap-1 h-11 px-4 rounded-full bg-[#f0f0f0]">
        <span className="text-[22px] font-bold text-[#0a0a0a] leading-none">Haarlem</span>
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
          <path
            d="M3.5 5.25L7 8.75L10.5 5.25"
            stroke="#0a0a0a"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
      <button className="w-11 h-11 flex items-center justify-center rounded-full bg-[#f0f0f0]">
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
          <circle cx="8" cy="8" r="5.5" stroke="#0a0a0a" strokeWidth="1.5" />
          <path d="M12.5 12.5L16 16" stroke="#0a0a0a" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </button>
    </div>
  );
}

// ─── Highlights ──────────────────────────────────────────────────────────────

// Deeper picks from the featured scene — not the top restaurants shown in the row below
const HIGHLIGHTS_RESTAURANTS = LATE_NIGHT_SCENE.restaurants.slice(3);

function HighlightsCard() {
  const router = useRouter();
  return (
    <div className="bg-[#11301d] rounded-2xl overflow-hidden">
      {/* Header */}
      <div className="px-3 pt-3 pb-2 flex flex-col gap-1.5">
        <span
          className="self-start px-2 py-0.5 rounded-full text-[11px] font-semibold shrink-0"
          style={{ border: "1px solid #fff592", color: "#fff592", backgroundColor: "rgba(255,245,146,0.08)" }}
        >
          New Scene Match
        </span>
        <div>
          <p className="text-[16px] font-bold text-[#fefefe] leading-[22px]">{LATE_NIGHT_SCENE.title}</p>
          <p className="text-[12px] font-medium" style={{ color: "rgba(254,254,254,0.65)" }}>
            Based on top reviews from your community
          </p>
        </div>
      </div>

      {/* Restaurant rows */}
      {HIGHLIGHTS_RESTAURANTS.map((r, i) => (
        <div key={r.id}>
          {i > 0 && (
            <div className="mx-3 h-px" style={{ backgroundColor: "rgba(255,255,255,0.08)" }} />
          )}
          <button onClick={() => router.push(`/restaurant/${r.id}`)} className="px-3 py-2.5 flex gap-3 w-full text-left">
            {/* Image */}
            <div className="w-24 h-24 rounded-xl overflow-hidden shrink-0 bg-[#1d5734]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={r.image} alt={r.name} className="w-full h-full object-cover" />
            </div>
            {/* Content */}
            <div className="flex flex-col gap-1.5 flex-1 min-w-0">
              {/* Community badge */}
              <div className="self-start inline-flex px-2 py-0.5 bg-[#dff0ff] border border-[#069af1] rounded-full text-[11px] font-medium text-[#0a0a0a] whitespace-nowrap">
                {r.badge}
              </div>
              <div className="flex flex-col gap-0.5">
              {/* Name */}
              <p className="text-[14px] font-bold text-[#fefefe] leading-[20px] truncate">{r.name}</p>
              {/* Meta */}
              <div className="flex items-center gap-1">
                <StarIcon />
                <span className="text-[14px] font-medium" style={{ color: "rgba(254,254,254,0.7)" }}>
                  {r.rating}
                </span>
                <span style={{ color: "rgba(254,254,254,0.35)" }}>·</span>
                <span className="text-[14px] font-medium truncate" style={{ color: "rgba(254,254,254,0.7)" }}>
                  {RESTAURANT_DETAILS[r.id]?.category ?? ""}
                </span>
                <span style={{ color: "rgba(254,254,254,0.35)" }}>·</span>
                <span className="text-[14px] font-medium shrink-0" style={{ color: "rgba(254,254,254,0.7)" }}>
                  {r.distance}
                </span>
              </div>
              </div>
              {/* Deal chips */}
              <div className="flex gap-1 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                {r.deals.map((d) => (
                  <DealChip key={d.label} label={d.label} variant={d.variant} />
                ))}
              </div>
            </div>
          </button>
        </div>
      ))}

      {/* Divider before footer */}
      <div className="mx-3 h-px" style={{ backgroundColor: "rgba(255,255,255,0.08)" }} />

      {/* Footer */}
      <div className="py-3 text-center">
        <span className="text-[12px] font-medium" style={{ color: "rgba(254,254,254,0.65)" }}>
          See all {LATE_NIGHT_SCENE.restaurants.length} restaurants in this scene
        </span>
      </div>
    </div>
  );
}

// ─── Friend highlight card ────────────────────────────────────────────────────

function FriendHighlightCard() {
  const router = useRouter();
  const restaurant = ALL_RESTAURANTS.find((r) => r.id === "ottos-burger")!;
  const details = RESTAURANT_DETAILS["ottos-burger"];

  return (
    <div className="bg-[#11301d] rounded-2xl overflow-hidden">
      {/* Header: photo bleed + gradient + friend content */}
      <div className="relative h-[138px] overflow-hidden">
        <div className="absolute top-[-12px] right-0 w-[160px] h-[175px]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/burger-restaurant-1.jpg" alt="" className="w-full h-full object-cover" />
        </div>
        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(to right, #11301d 52%, rgba(17,48,29,0.88) 68%, rgba(17,48,29,0) 100%)" }}
        />
        <div className="absolute inset-0 px-3 flex flex-col justify-center gap-2">
          <span
            className="self-start px-2 py-0.5 rounded-full text-[12px] font-semibold text-[#fefefe] shrink-0 whitespace-nowrap"
            style={{ border: "1px solid #53f293", backgroundColor: "rgba(83,242,147,0.2)" }}
          >
            Friend · Amongst Friends
          </span>
          <p className="text-[14px] font-bold text-[#fefefe] leading-[20px]">
            &ldquo;Best burger I&apos;ve had yet! Get one now&rdquo;
          </p>
          <div className="flex items-center gap-1.5">
            <div className="w-[18px] h-[18px] rounded-full overflow-hidden shrink-0">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/avatar-1.jpg" alt="" className="w-full h-full object-cover" />
            </div>
            <span className="text-[12px] font-medium text-[#fefefe]">Tina</span>
            <span className="text-[12px] font-medium" style={{ color: "rgba(254,254,254,0.5)" }}>·</span>
            <span className="text-[12px] font-medium" style={{ color: "rgba(254,254,254,0.65)" }}>May 15, 2026</span>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="h-px" style={{ backgroundColor: "rgba(255,255,255,0.08)" }} />

      {/* Restaurant row — same style as community card rows */}
      <button onClick={() => router.push("/restaurant/ottos-burger")} className="w-full px-3 py-2.5 flex gap-3 text-left">
        <div className="w-24 h-24 rounded-xl overflow-hidden shrink-0 bg-[#1d5734]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/burger-restaurant-1.jpg" alt={restaurant.name} className="w-full h-full object-cover" />
        </div>
        <div className="flex flex-col gap-1.5 flex-1 min-w-0">
          <div
            className="self-start inline-flex items-center gap-1.5 px-1.5 py-0.5 rounded-full text-[11px] font-medium text-[#0a0a0a] whitespace-nowrap shrink-0"
            style={{ border: "1px solid #3ee380", backgroundColor: "#d8ffe7" }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/avatar-1.jpg" alt="" className="w-[18px] h-[18px] rounded-full object-cover shrink-0" />
            Tina&apos;s top pick
          </div>
          <div className="flex flex-col gap-0.5">
            <p className="text-[14px] font-bold text-[#fefefe] leading-[20px] truncate">{restaurant.name}</p>
            <div className="flex items-center gap-1">
              <StarIcon />
              <span className="text-[14px] font-medium" style={{ color: "rgba(254,254,254,0.7)" }}>{restaurant.rating}</span>
              <span style={{ color: "rgba(254,254,254,0.35)" }}>·</span>
              <span className="text-[14px] font-medium truncate" style={{ color: "rgba(254,254,254,0.7)" }}>{details?.category}</span>
              <span style={{ color: "rgba(254,254,254,0.35)" }}>·</span>
              <span className="text-[14px] font-medium shrink-0" style={{ color: "rgba(254,254,254,0.7)" }}>{restaurant.distance}</span>
            </div>
          </div>
          <div className="flex gap-1 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {restaurant.deals.map((d) => (
              <DealChip key={d.label} label={d.label} variant={d.variant} />
            ))}
          </div>
        </div>
      </button>
    </div>
  );
}

// ─── Social badges ───────────────────────────────────────────────────────────

function FriendBadge({ text, avatar, absolute = true }: { text: string; avatar?: string; absolute?: boolean }) {
  return (
    <div
      className={`${absolute ? "absolute top-3 left-1.5 z-10 max-w-[calc(100%-12px)]" : "self-start"} inline-flex items-center gap-1.5 px-1.5 py-0.5 rounded-full text-[11px] font-medium text-[#0a0a0a] whitespace-nowrap overflow-hidden`}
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

function CommunityBadge({ text, absolute = true }: { text: string; absolute?: boolean }) {
  return (
    <div
      className={`${absolute ? "absolute top-3 left-1.5 z-10 max-w-[calc(100%-12px)]" : "self-start"} inline-flex px-2 py-0.5 bg-[#dff0ff] border border-[#069af1] rounded-full text-[11px] font-medium text-[#0a0a0a] whitespace-nowrap overflow-hidden text-ellipsis`}
    >
      {text}
    </div>
  );
}

// ─── Scene row ───────────────────────────────────────────────────────────────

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
      {/* Image */}
      <div className="relative h-[175px] rounded-2xl overflow-hidden bg-[#f0f0f0]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={restaurant.image}
          alt={restaurant.name}
          className="w-full h-full object-cover"
        />
        <button
          onClick={(e) => { e.stopPropagation(); onToggleFavourite(); }}
          className="absolute bottom-2 right-2 w-7 h-7 flex items-center justify-center"
          aria-label={isFavourited ? "Remove from favourites" : "Add to favourites"}
        >
          <HeartIcon filled={isFavourited} size={18} />
        </button>
      </div>
      {/* Badge: friend (post-invite) or community */}
      {friendsAdded && restaurant.friendBadge
        ? <FriendBadge text={restaurant.friendBadge} avatar={restaurant.friendAvatar} />
        : restaurant.badge && <CommunityBadge text={restaurant.badge} />
      }
      {/* Card content */}
      <div className="flex flex-col gap-0.5">
        <p className="text-[14px] font-bold text-[#1c1d28] truncate leading-[20px]">
          {restaurant.name}
        </p>
        <div className="flex items-center gap-1 text-[14px] font-medium text-[rgba(28,29,40,0.6)]">
          <StarIcon />
          <span>{restaurant.rating}</span>
          <span>({restaurant.reviews})</span>
          <span className="w-px h-3 bg-[rgba(28,29,40,0.2)] mx-0.5 shrink-0" />
          <span>{restaurant.distance}</span>
        </div>
      </div>
      {/* Deal chips — single row, scrollable */}
      <div className="flex gap-1 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden shrink-0">
        {restaurant.deals.map((deal) => (
          <DealChip key={deal.label} label={deal.label} variant={deal.variant} />
        ))}
      </div>
    </div>
  );
}

function SceneRow({
  scene,
  favouriteIds,
  onToggle,
  friendsAdded,
}: {
  scene: Scene;
  favouriteIds: string[];
  onToggle: (id: string) => void;
  friendsAdded: boolean;
}) {
  const router = useRouter();
  return (
    <div className="flex flex-col gap-2.5">
      <SectionHeader title={scene.title} onShowAll={() => router.push(`/scenes/${scene.id}`)} />
      {/* Avatar tagline */}
      <div className="flex items-center gap-2 px-4">
        <AvatarStack avatars={scene.avatars} />
        <p className="text-[12px] font-medium text-[#0a0a0a] leading-[1.3]">{scene.tagline}</p>
      </div>
      {/* Horizontal scroll */}
      <div className="overflow-x-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
        <div className="flex gap-3 pl-4 pr-4">
          {scene.restaurants.map((r) => (
            <SceneCard
              key={r.id}
              restaurant={r}
              isFavourited={favouriteIds.includes(r.id)}
              onToggleFavourite={() => onToggle(r.id)}
              friendsAdded={friendsAdded}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Invite banner ───────────────────────────────────────────────────────────

function InviteBanner({ onInvite }: { onInvite?: () => void }) {
  return (
    <div className="relative h-[142px] rounded-2xl overflow-hidden bg-[#11301d]">
      {/* Background photo */}
      <div className="absolute top-0 right-0 w-[55%] h-full">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/friend-restaurant-1.jpg"
          alt=""
          className="w-full h-full object-cover"
        />
        {/* Gradient fade to dark green */}
        <div
          className="absolute inset-0"
          style={{
            background: "linear-gradient(to right, #11301d 0%, transparent 60%)",
          }}
        />
      </div>
      {/* Content */}
      <div className="absolute top-4 left-4 flex flex-col gap-4 w-[196px]">
        <p className="text-[20px] font-bold text-white leading-[26px]">
          Earn 10€ for each
          <br />
          friend you invite!
        </p>
        <button
          onClick={onInvite}
          className="self-start px-4 py-3 bg-[#53f293] rounded-2xl text-[14px] font-semibold text-[#0a0a0a] leading-[18px]"
        >
          Invite friends
        </button>
      </div>
    </div>
  );
}

// ─── My Favourites ────────────────────────────────────────────────────────────

function FavouriteListItem({
  restaurant,
  onRemove,
}: {
  restaurant: SceneRestaurant;
  onRemove: () => void;
}) {
  return (
    <div className="flex flex-col gap-2">
      {/* Horizontal row: image + content */}
      <div className="flex items-center gap-3">
        {/* Image with red heart overlay */}
        <div className="relative w-24 h-24 rounded-2xl overflow-hidden shrink-0 bg-[#f0f0f0]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={restaurant.image} alt={restaurant.name} className="w-full h-full object-cover" />
          <button
            onClick={onRemove}
            className="absolute top-2 right-1.5 w-6 h-6 flex items-center justify-center"
            aria-label="Remove from favourites"
          >
            <HeartIcon filled size={18} />
          </button>
        </div>
        {/* Content */}
        <div className="flex flex-col gap-1.5 flex-1 min-w-0">
          {restaurant.badge && <CommunityBadge text={restaurant.badge} absolute={false} />}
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

function MyFavourites({
  favourites,
  onRemove,
}: {
  favourites: SceneRestaurant[];
  onRemove: (id: string) => void;
}) {
  const hasItems = favourites.length > 0;

  return (
    <div className="flex flex-col gap-3">
      <SectionHeader title="My favourites" showAll={hasItems} />

      {hasItems ? (
        <div className="flex flex-col gap-5 px-4">
          {favourites.map((r) => (
            <FavouriteListItem key={r.id} restaurant={r} onRemove={() => onRemove(r.id)} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center gap-3 py-8 px-4">
          <div className="w-16 h-16 rounded-full bg-[#fee2e2] flex items-center justify-center">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
              <path
                d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"
                fill="#f24141"
                opacity="0.5"
              />
            </svg>
          </div>
          <div className="text-center flex flex-col gap-1">
            <p className="text-[16px] font-bold text-[#0a0a0a]">Nothing saved… yet!</p>
            <p className="text-[13px] font-medium text-[#737373] max-w-[220px]">
              Tap the heart icon to save the places you want to discover.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Bottom Tab Bar ──────────────────────────────────────────────────────────


// ─── Page ────────────────────────────────────────────────────────────────────

export default function HomePage() {
  const router = useRouter();
  const [favouriteIds, setFavouriteIds] = useState<string[]>([]);
  const [friendsAdded, setFriendsAdded] = useState(false);

  useEffect(() => {
    setFriendsAdded(hasFriends());
  }, []);

  function handleInvite() {
    setHasFriends();
    setFriendsAdded(true);
  }

  function toggleFavourite(id: string) {
    setFavouriteIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  }

  const favouriteRestaurants = favouriteIds
    .map((id) => ALL_RESTAURANTS.find((r) => r.id === id))
    .filter((r): r is SceneRestaurant => r !== undefined);

  return (
    <>
      <StatusBar />
      <HomeNavBar />

      {/* Scrollable content */}
      <div className="flex-1 overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {/* Welcome */}
        <div className="px-4 pb-4">
          <h1 className="text-[28px] font-bold text-[#0a0a0a] leading-[34px]">Welcome, Sofia</h1>
          <p className="text-[14px] font-medium mt-1" style={{ color: "rgba(0,0,0,0.7)" }}>
            Taste scenes curated just for you.
          </p>
        </div>

        {/* Highlights — friend card replaces community card after first invite */}
        <div className="flex flex-col gap-2.5 mb-8">
          <SectionHeader title="This weeks Highlights" onShowAll={() => router.push("/discover?scenes=1")} />
          <div className="px-4">
            {friendsAdded ? <FriendHighlightCard /> : <HighlightsCard />}
          </div>
        </div>

        {/* Late night scene — featured scene, top picks shown here */}
        <div className="mb-8">
          <SceneRow
            scene={{ ...LATE_NIGHT_SCENE, restaurants: LATE_NIGHT_SCENE.restaurants.slice(0, 3) }}
            favouriteIds={favouriteIds}
            onToggle={toggleFavourite}
            friendsAdded={friendsAdded}
          />
        </div>

        {/* Burger scene */}
        <div className="mb-8">
          <SceneRow
            scene={BURGER_SCENE}
            favouriteIds={favouriteIds}
            onToggle={toggleFavourite}
            friendsAdded={friendsAdded}
          />
        </div>

        {/* Brunch scene */}
        <div className="mb-8">
          <SceneRow
            scene={BRUNCH_SCENE}
            favouriteIds={favouriteIds}
            onToggle={toggleFavourite}
            friendsAdded={friendsAdded}
          />
        </div>

        {/* Invite banner — hidden once friends are added */}
        {!friendsAdded && (
          <div className="px-4 mb-8">
            <InviteBanner onInvite={handleInvite} />
          </div>
        )}

        {/* My Favourites */}
        <div className="mb-8">
          <MyFavourites
            favourites={favouriteRestaurants}
            onRemove={toggleFavourite}
          />
        </div>
      </div>

      <BottomTabBar />
    </>
  );
}
