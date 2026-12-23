import { API_BASE_URL } from "../config/env.js";

// Respons gagal dari backend. `message` kosong jika backend tidak mengirim pesan.
export class ApiError extends Error {
  constructor(status, message = "") {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

function send(path, { method = "GET", form } = {}) {
  return fetch(`${API_BASE_URL}${path}`, {
    method,
    credentials: "include",
    // URLSearchParams membuat browser mengirim application/x-www-form-urlencoded.
    body: form && new URLSearchParams(form),
  });
}

// Error 500 bisa berisi HTML, jadi body yang bukan JSON dianggap kosong.
async function readBody(response) {
  try {
    return await response.json();
  } catch {
    return null;
  }
}

let refreshPromise = null;

// Request yang bersamaan mendapat 401 menunggu satu refresh yang sama.
function refreshAccessToken() {
  refreshPromise ??= send("/api/auth/refresh")
    .then((response) => response.ok)
    .finally(() => {
      refreshPromise = null;
    });

  return refreshPromise;
}

// Mengembalikan `data` dari respons, atau melempar ApiError jika gagal.
export async function request(path, { refreshOn401 = true, ...options } = {}) {
  let response = await send(path, options);

  if (response.status === 401 && refreshOn401 && (await refreshAccessToken())) {
    response = await send(path, options);
  }

  const body = await readBody(response);
  if (!response.ok) {
    throw new ApiError(response.status, body?.error?.message);
  }

  return body?.data ?? null;
}

export function getErrorMessage(error, fallback) {
  return error instanceof ApiError && error.message ? error.message : fallback;
}
