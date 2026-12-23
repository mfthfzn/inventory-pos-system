import { ApiError, request } from "../../../services/api.js";

export async function getSession() {
  const user = await request("/api/auth/session");
  if (!user) throw new ApiError(500);
  return user;
}

// 401 dari login dan reset password berarti input salah, bukan sesi kedaluwarsa.
export function login({ email, password }) {
  return request("/api/auth/login", {
    method: "POST",
    form: { email, password },
    refreshOn401: false,
  });
}

export function logout() {
  return request("/api/auth/logout", { method: "DELETE" });
}

export function sendResetLink(email) {
  return request("/api/auth/forgot-password", {
    method: "POST",
    form: { email },
  });
}

export function resetPassword({ token, newPassword, confirmPassword }) {
  return request(`/api/auth/reset-password?token=${encodeURIComponent(token)}`, {
    method: "POST",
    form: {
      "new-password": newPassword,
      "retype-new-password": confirmPassword,
    },
    refreshOn401: false,
  });
}
