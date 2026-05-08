const CLERK_LOGOUT_FLAG = "clerkLogoutAt";

export async function logoutEverywhere({ logout, signOut, navigate }) {
  sessionStorage.setItem(CLERK_LOGOUT_FLAG, String(Date.now()));
  logout();

  if (signOut) {
    await signOut({ redirectUrl: "/login" });
    return;
  }

  navigate("/login", { replace: true });
}

export function wasClerkLogoutRecent() {
  const value = Number(sessionStorage.getItem(CLERK_LOGOUT_FLAG) || 0);
  return value > 0 && Date.now() - value < 5000;
}

export function clearClerkLogoutFlag() {
  sessionStorage.removeItem(CLERK_LOGOUT_FLAG);
}
