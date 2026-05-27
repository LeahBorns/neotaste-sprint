"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { StatusBar } from "@/app/components/StatusBar";
import { BottomTabBar } from "@/app/components/BottomTabBar";
import {
  type Deal,
  type SceneRestaurant,
  type Scene,
  BURGER_SCENE,
  BRUNCH_SCENE,
  ALL_RESTAURANTS,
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

function SmallAvatarStack({ avatars }: { avatars: string[] }) {
  return (
    <div className="flex items-center shrink-0">
      {avatars.map((src, i) => (
        <div
          key={src}
          className="w-[24px] h-[24px] rounded-full overflow-hidden border-[1.5px] border-white shrink-0"
          style={{ marginLeft: i > 0 ? -8 : 0, zIndex: avatars.length - i }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={src} alt="" className="w-full h-full object-cover" />
        </div>
      ))}
    </div>
  );
}

function HighlightsCard() {
  return (
    <div className="relative bg-[#11301d] rounded-2xl overflow-hidden" style={{ minHeight: 210 }}>

      {/* Food photo — bleeds in from top-right */}
      <div
        className="absolute top-0 h-[152px] overflow-hidden rounded-tr-2xl"
        style={{ left: "63%", right: 0 }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/brunch-restaurant-1.jpg"
          alt=""
          className="w-full h-full object-cover"
        />
      </div>

      {/* Gradient: dark green on left fades photo out */}
      <div
        className="absolute inset-0"
        style={{
          background: "linear-gradient(to right, #11301d 52%, rgba(17,48,29,0.85) 65%, transparent 88%)",
        }}
      />

      {/* Content */}
      <div className="relative z-10 p-3 flex flex-col gap-3">

        {/* Top row: chip + small avatars */}
        <div className="flex items-center gap-2">
          <span
            className="px-2 py-1 rounded-full text-[12px] font-semibold text-[#fefefe] shrink-0"
            style={{
              backgroundColor: "rgba(254,254,254,0.2)",
              border: "1px solid rgba(254,254,254,0.7)",
            }}
          >
            Community · Slow Sunday Mornings
          </span>
          <SmallAvatarStack
            avatars={["/images/avatar-1.jpg", "/images/avatar-2.jpg", "/images/avatar-3.jpg"]}
          />
        </div>

        {/* Headline + subtext */}
        <div className="flex flex-col gap-0.5">
          <p className="text-[14px] font-bold text-[#fefefe] leading-5">
            12 tasters like you went this week
          </p>
          <p className="text-[12px] font-medium" style={{ color: "rgba(254,254,254,0.8)" }}>
            4 said &ldquo;Would go back&rdquo;
          </p>
        </div>

        {/* Restaurant glass block */}
        <div
          className="rounded-2xl p-3 flex flex-col gap-2"
          style={{ backgroundColor: "#1D5734" }}
        >
          <div className="flex flex-col gap-0.5">
            <p className="text-[16px] font-bold text-[#fefefe] leading-5 tracking-[0.25px]">
              Camping Coffee im Kaufmannshaus
            </p>
            <div className="flex items-center gap-1 flex-wrap">
              <StarIcon />
              <span className="text-[14px] font-medium" style={{ color: "rgba(254,254,254,0.7)" }}>
                4,8
              </span>
              <span className="text-[14px] font-medium" style={{ color: "rgba(254,254,254,0.7)" }}>
                (143)
              </span>
              <span style={{ color: "rgba(254,254,254,0.5)" }}>·</span>
              <span className="text-[14px] font-medium" style={{ color: "rgba(254,254,254,0.7)" }}>
                Café, Drinks
              </span>
              <span style={{ color: "rgba(254,254,254,0.5)" }}>·</span>
              <span className="text-[14px] font-medium" style={{ color: "rgba(254,254,254,0.7)" }}>
                4,5 km
              </span>
            </div>
          </div>
          <div className="flex gap-1.5">
            <DealChip label="2for1 Coffee" variant="green" />
            <DealChip label="Free Drink" variant="green" />
          </div>
        </div>

      </div>
    </div>
  );
}

// ─── Social badges ───────────────────────────────────────────────────────────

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
}: {
  restaurant: SceneRestaurant;
  isFavourited: boolean;
  onToggleFavourite: () => void;
}) {
  return (
    <div className="relative flex flex-col gap-2 w-[220px] shrink-0">
      {/* Image */}
      <div className="relative h-[168px] rounded-2xl overflow-hidden bg-[#f0f0f0]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={restaurant.image}
          alt={restaurant.name}
          className="w-full h-full object-cover"
        />
        <button
          onClick={onToggleFavourite}
          className="absolute bottom-2 right-2 w-7 h-7 flex items-center justify-center"
          aria-label={isFavourited ? "Remove from favourites" : "Add to favourites"}
        >
          <HeartIcon filled={isFavourited} size={18} />
        </button>
      </div>
      {/* Community badge (overlays image top-left) */}
      {restaurant.badge && <CommunityBadge text={restaurant.badge} />}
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
}: {
  scene: Scene;
  favouriteIds: string[];
  onToggle: (id: string) => void;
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
            />
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Invite banner ───────────────────────────────────────────────────────────

function InviteBanner() {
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
        <button className="self-start px-4 py-3 bg-[#53f293] rounded-2xl text-[14px] font-semibold text-[#0a0a0a] leading-[18px]">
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
  const [favouriteIds, setFavouriteIds] = useState<string[]>([]);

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

        {/* Highlights */}
        <div className="flex flex-col gap-2.5 mb-8">
          <SectionHeader title="This weeks Highlights" />
          <div className="px-4">
            <HighlightsCard />
          </div>
        </div>

        {/* Burger scene */}
        <div className="mb-8">
          <SceneRow
            scene={BURGER_SCENE}
            favouriteIds={favouriteIds}
            onToggle={toggleFavourite}
          />
        </div>

        {/* Brunch scene */}
        <div className="mb-8">
          <SceneRow
            scene={BRUNCH_SCENE}
            favouriteIds={favouriteIds}
            onToggle={toggleFavourite}
          />
        </div>

        {/* Invite banner */}
        <div className="px-4 mb-8">
          <InviteBanner />
        </div>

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
