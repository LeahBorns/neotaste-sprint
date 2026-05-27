"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { StatusBar } from "@/app/components/StatusBar";
import { BottomTabBar } from "@/app/components/BottomTabBar";
import { getBookings, type StoredBooking } from "@/app/lib/bookings-store";

// ─── Icons ───────────────────────────────────────────────────────────────────

function SignpostIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="shrink-0">
      <path d="M8 2V14" stroke="#0a0a0a" strokeWidth="1.3" strokeLinecap="round" />
      <path d="M8 4H12.5L14 5.5L12.5 7H8V4Z" stroke="#0a0a0a" strokeWidth="1.3" strokeLinejoin="round" />
      <path d="M8 8.5H4L2.5 10L4 11.5H8V8.5Z" stroke="#0a0a0a" strokeWidth="1.3" strokeLinejoin="round" />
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

function BanIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="shrink-0">
      <circle cx="8" cy="8" r="5.5" stroke="#0a0a0a" strokeWidth="1.3" />
      <path d="M4.1 4.1L11.9 11.9" stroke="#0a0a0a" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}

function ServiceBellIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="shrink-0">
      <path d="M2.5 12.5H13.5" stroke="#0a0a0a" strokeWidth="1.3" strokeLinecap="round" />
      <path d="M8 2.5V3.5" stroke="#0a0a0a" strokeWidth="1.3" strokeLinecap="round" />
      <path d="M3.5 12.5C3.5 9.46 5.51 7 8 7C10.49 7 12.5 9.46 12.5 12.5" stroke="#0a0a0a" strokeWidth="1.3" strokeLinecap="round" />
      <path d="M6 3.5C6 2.39 6.9 1.5 8 1.5C9.1 1.5 10 2.39 10 3.5" stroke="#0a0a0a" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}

function ChevronRightIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" className="shrink-0">
      <path d="M4.5 2.5L7.5 6L4.5 9.5" stroke="rgba(0,0,0,0.4)" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// ─── Types & data ─────────────────────────────────────────────────────────────

type Booking = StoredBooking;

const DEMO_BOOKINGS: Booking[] = [
  {
    id: "b1",
    restaurantId: "camping-coffee",
    restaurantName: "Camping Coffee im Kaufmannshaus",
    dealName: "2for1 Bowl",
    image: "/images/brunch-restaurant-5.jpg",
    dateLabel: "Today",
    timeRange: "16:00 – 20:00",
    redeemable: true,
  },
  {
    id: "b2",
    restaurantId: "peter-pane",
    restaurantName: "Peter Pane Altona",
    dealName: "2for1 Burger",
    image: "/images/burger-restaurant-4.jpg",
    dateLabel: "Thursday, 18.01.2026",
    timeRange: "12:00 – 20:00",
    redeemable: false,
    redeemableIn: "3 days",
  },
];

// ─── Booking card ─────────────────────────────────────────────────────────────

function BookingCard({ booking }: { booking: Booking }) {
  const router = useRouter();

  return (
    <div className="bg-white rounded-[24px] shadow-[0_4px_12px_rgba(0,0,0,0.12)] p-3 flex flex-col gap-4">
      {/* Hero image */}
      <div className="relative w-full h-[164px] rounded-[20px] overflow-hidden bg-[#d9d9d9]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={booking.image} alt="" className="w-full h-full object-cover" />
      </div>

      <div className="flex flex-col gap-4">
        {/* Restaurant name + deal/time row */}
        <div className="flex flex-col gap-2">
          <h2 className="text-[20px] font-bold text-[#0a0a0a] leading-[26px]">
            {booking.restaurantName}
          </h2>
          <button
            className="flex items-center gap-1 self-start"
            onClick={() => router.push(`/restaurant/${booking.restaurantId}`)}
          >
            <span className="text-[14px] font-medium text-[rgba(0,0,0,0.7)] leading-[20px]">
              {booking.dealName}
            </span>
            <span className="w-[3px] h-[3px] rounded-full bg-[rgba(0,0,0,0.3)] shrink-0 mx-0.5" />
            <span className="text-[14px] font-medium text-[rgba(0,0,0,0.7)] leading-[20px]">
              {booking.dateLabel.split(",")[0]}, {booking.timeRange}
            </span>
            <ChevronRightIcon />
          </button>
        </div>

        {/* Divider */}
        <div className="h-px bg-[rgba(0,0,0,0.05)]" />

        {/* Action chips */}
        <div className="flex gap-2">
          {[
            { icon: <SignpostIcon />, label: "Location" },
            { icon: <ShareIcon />, label: "Share" },
            { icon: <BanIcon />, label: "Cancel" },
            { icon: <ServiceBellIcon />, label: "Support" },
          ].map(({ icon, label }) => (
            <button
              key={label}
              className="flex-1 flex flex-col items-center gap-1 px-3 py-2 bg-[#f5f5f5] rounded-xl"
            >
              {icon}
              <span className="text-[12px] font-semibold text-[#0a0a0a] leading-[16px]">
                {label}
              </span>
            </button>
          ))}
        </div>

        {/* CTA */}
        {booking.redeemable ? (
          <button
            onClick={() =>
              router.push(
                `/review?restaurantId=${booking.restaurantId}&deal=${encodeURIComponent(booking.dealName)}`
              )
            }
            className="w-full py-4 rounded-2xl bg-[#53f293] text-[16px] font-semibold text-[#0a0a0a] leading-[20px] text-center"
          >
            Redeem deal
          </button>
        ) : (
          <button
            disabled
            className="w-full py-4 rounded-2xl bg-[#bafad4] text-[16px] font-semibold text-[rgba(0,0,0,0.5)] leading-[20px] text-center"
          >
            Redeemable in {booking.redeemableIn}
          </button>
        )}
      </div>
    </div>
  );
}

// ─── Bottom tab bar ───────────────────────────────────────────────────────────

// ─── Page ─────────────────────────────────────────────────────────────────────

type PageTab = "upcoming" | "history";

export default function BookingsPage() {
  const [activeTab, setActiveTab] = useState<PageTab>("upcoming");
  const [upcoming, setUpcoming] = useState<Booking[]>(DEMO_BOOKINGS);

  useEffect(() => {
    const stored = getBookings();
    setUpcoming(stored.length > 0 ? stored : DEMO_BOOKINGS);
  }, []);

  return (
    <>
      <StatusBar />
      <div className="flex-1 overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">

        {/* Heading */}
        <div className="px-4 pt-4">
          <h1 className="text-[32px] font-bold text-[#0a0a0a] leading-[38px]">Bookings</h1>
        </div>

        {/* Upcoming / History tab bar */}
        <div className="flex border-b border-[rgba(0,0,0,0.1)] mt-2">
          {(["upcoming", "history"] as PageTab[]).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-4 text-[14px] font-semibold leading-[18px] border-b-[3px] transition-colors ${
                activeTab === tab
                  ? "border-[#11301d] text-[#0a0a0a]"
                  : "border-transparent text-[#737373]"
              }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="flex flex-col gap-4 px-4 pt-4 pb-8">
          {activeTab === "upcoming" ? (
            upcoming.map((booking) => (
              <BookingCard key={booking.id} booking={booking} />
            ))
          ) : (
            <div className="flex flex-col items-center justify-center py-20 gap-2">
              <span className="text-[32px]">🧾</span>
              <p className="text-[14px] font-semibold text-[#0a0a0a] leading-[20px]">No past bookings yet</p>
              <p className="text-[13px] font-medium text-[#737373] leading-[18px] text-center">
                Redeemed deals will show up here
              </p>
            </div>
          )}
        </div>

      </div>
      <BottomTabBar />
    </>
  );
}
