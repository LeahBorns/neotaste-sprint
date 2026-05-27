export interface StoredBooking {
  id: string;
  restaurantId: string;
  restaurantName: string;
  dealName: string;
  image: string;
  dateLabel: string;
  timeRange: string;
  redeemable: boolean;
  redeemableIn?: string;
}

export function getBookings(): StoredBooking[] {
  if (typeof window === "undefined") return [];
  try {
    return JSON.parse(localStorage.getItem("nt_bookings") || "[]");
  } catch {
    return [];
  }
}

export function addBooking(booking: Omit<StoredBooking, "id">): void {
  const bookings = getBookings();
  const alreadyExists = bookings.some(
    (b) => b.restaurantId === booking.restaurantId && b.dealName === booking.dealName
  );
  if (!alreadyExists) {
    bookings.unshift({ ...booking, id: `b-${Date.now()}` });
    localStorage.setItem("nt_bookings", JSON.stringify(bookings));
  }
}
