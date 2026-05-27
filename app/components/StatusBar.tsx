export function StatusBar() {
  return (
    <div className="flex items-center justify-between px-6 pt-3 pb-1 shrink-0">
      <span className="text-[15px] font-semibold text-black">9:41</span>
      <div className="flex items-center gap-[6px]">
        {/* Signal */}
        <svg width="17" height="12" viewBox="0 0 17 12" fill="none">
          <rect x="0" y="7" width="3" height="5" rx="1" fill="black" />
          <rect x="4.5" y="5" width="3" height="7" rx="1" fill="black" />
          <rect x="9" y="3" width="3" height="9" rx="1" fill="black" />
          <rect x="13.5" y="0" width="3" height="12" rx="1" fill="black" />
        </svg>
        {/* Wifi */}
        <svg width="16" height="12" viewBox="0 0 16 12" fill="none">
          <circle cx="8" cy="11" r="1.5" fill="black" />
          <path d="M4.2 7.8C5.3 6.7 6.6 6 8 6s2.7.7 3.8 1.8" stroke="black" strokeWidth="1.5" strokeLinecap="round" fill="none" />
          <path d="M1.5 5.2C3.2 3.5 5.5 2.5 8 2.5s4.8 1 6.5 2.7" stroke="black" strokeWidth="1.5" strokeLinecap="round" fill="none" />
        </svg>
        {/* Battery */}
        <svg width="25" height="12" viewBox="0 0 25 12" fill="none">
          <rect x="0.5" y="0.5" width="21" height="11" rx="3.5" stroke="black" strokeOpacity="0.35" />
          <rect x="2" y="2" width="18" height="8" rx="2" fill="black" />
          <path d="M23 4.5V7.5C23.8 7.2 24.5 6.6 24.5 6s-.7-1.2-1.5-1.5z" fill="black" fillOpacity="0.4" />
        </svg>
      </div>
    </div>
  );
}
