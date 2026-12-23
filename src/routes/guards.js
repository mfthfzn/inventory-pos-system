import { redirect } from "@tanstack/react-router";

import { HOME_PATHS } from "../config/navigation.js";

export function requireRole(role) {
  return ({ context }) => {
    const { status, user } = context.auth;

    if (status !== "authenticated") {
      throw redirect({ to: "/login" });
    }
    if (user.role !== role) {
      throw redirect({ to: HOME_PATHS[user.role] });
    }
  };
}

export function requireGuest({ context }) {
  const { status, user } = context.auth;

  if (status === "authenticated") {
    throw redirect({ to: HOME_PATHS[user.role] });
  }
}
