"use client";

import { useRouter, usePathname } from "next/navigation";

export function BottomTabBar() {
  const router = useRouter();
  const pathname = usePathname();

  const isActive = (path: string) => pathname.startsWith(path);

  function Tab({
    label,
    path,
    icon,
  }: {
    label: string;
    path: string;
    icon: React.ReactNode;
  }) {
    const active = isActive(path);
    return (
      <button
        onClick={() => router.push(path)}
        className={`flex-1 flex flex-col items-center gap-px py-[6px] px-2 relative ${active ? "" : "opacity-50"}`}
      >
        {active && (
          <div className="absolute inset-0 bg-[rgba(0,0,0,0.05)] rounded-[100px]" />
        )}
        <div className="relative h-[28px] flex items-center justify-center">
          {icon}
        </div>
        <span className="relative text-[10px] font-medium text-[#0a0a0a] leading-[12px]">
          {label}
        </span>
      </button>
    );
  }

  return (
    <div className="shrink-0 px-[25px] pt-[14px] pb-[26px] bg-[#fefefe]">
      <div className="flex items-stretch bg-white rounded-[296px] border border-[rgba(0,0,0,0.09)] shadow-[0_1px_6px_rgba(0,0,0,0.07)]">
        <Tab
          label="Home"
          path="/home"
          icon={
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <path
                d="M3 9.5L12 3L21 9.5V20C21 20.6 20.6 21 20 21H15.5V15.5H8.5V21H4C3.4 21 3 20.6 3 20V9.5Z"
                stroke="#0a0a0a"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          }
        />
        <Tab
          label="Discover"
          path="/discover"
          icon={
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <path
                d="M12 2C8.69 2 6 4.69 6 8C6 12.5 12 22 12 22C12 22 18 12.5 18 8C18 4.69 15.31 2 12 2Z"
                stroke="#0a0a0a"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="12" cy="8" r="2.2" stroke="#0a0a0a" strokeWidth="1.4" />
            </svg>
          }
        />
        <Tab
          label="Bookings"
          path="/bookings"
          icon={
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <rect x="3" y="3" width="18" height="18" rx="3.5" stroke="#0a0a0a" strokeWidth="1.6" />
              <path
                d="M8 12L11 15L16 9"
                stroke="#0a0a0a"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          }
        />
        <Tab
          label="Profile"
          path="/profile"
          icon={
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="8" r="4" stroke="#0a0a0a" strokeWidth="1.6" />
              <path
                d="M4 20C4 16.69 7.58 14 12 14C16.42 14 20 16.69 20 20"
                stroke="#0a0a0a"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </svg>
          }
        />
      </div>
    </div>
  );
}
