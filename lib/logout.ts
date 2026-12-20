"use client";

import { signOut } from "next-auth/react";

export async function logout() {
  // Keep navigation on the current origin even if the auth server has a stale base URL.
  await signOut({ redirect: false, redirectTo: "/" });
  window.location.replace("/");
}
