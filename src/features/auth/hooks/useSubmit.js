import { useState } from "react";
import { flushSync } from "react-dom";

import { getErrorMessage } from "../../../services/api.js";

// Mengurus loading dan pesan form. `action` menerima FormData dan boleh
// mengembalikan pesan sukses.
export function useSubmit(action, fallbackMessage) {
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const focusedElement = document.activeElement;
    setMessage("");
    setLoading(true);

    try {
      setMessage((await action(form)) ?? "");
    } catch (error) {
      setMessage(getErrorMessage(error, fallbackMessage));
    }

    // Tombol kehilangan focus saat dinonaktifkan, jadi focus dikembalikan
    // setelah tombol aktif lagi.
    flushSync(() => setLoading(false));
    if (document.activeElement === document.body) focusedElement.focus();
  }

  return { message, loading, handleSubmit };
}
