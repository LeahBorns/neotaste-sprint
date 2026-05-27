export function hasFriends(): boolean {
  if (typeof window === "undefined") return false;
  return localStorage.getItem("nt_has_friends") === "true";
}

export function setHasFriends(): void {
  localStorage.setItem("nt_has_friends", "true");
}
