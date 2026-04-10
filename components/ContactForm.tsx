"use client";

import { useState } from "react";
import { WEB3FORMS_SUBMIT_URL } from "@/lib/web3forms";

type FormStatus = "idle" | "submitting" | "success" | "error";

const DEFAULT_SUCCESS =
  "Thank you! Your submission has been received! We'll be in touch soon!";

export function ContactForm() {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [successDetail, setSuccessDetail] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    setErrorMessage(null);
    setSuccessDetail(null);

    if (!email) {
      setErrorMessage("Please enter your email address.");
      setStatus("error");
      return;
    }

    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;
    if (!accessKey) {
      setErrorMessage(
        "Contact form is not configured (missing NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY).",
      );
      setStatus("error");
      return;
    }

    setStatus("submitting");
    try {
      const res = await fetch(WEB3FORMS_SUBMIT_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: accessKey,
          subject: "Mequon Rentals — website contact",
          from_name: "Mequon Rentals website",
          name: name || "Not provided",
          email,
          message: message || "(no message)",
        }),
      });

      const payload: unknown = await res.json().catch(() => null);
      const msg =
        payload &&
        typeof payload === "object" &&
        "message" in payload &&
        typeof (payload as { message: unknown }).message === "string"
          ? (payload as { message: string }).message
          : null;

      const ok =
        payload &&
        typeof payload === "object" &&
        "success" in payload &&
        (payload as { success: unknown }).success === true;

      if (ok) {
        setSuccessDetail(msg && msg.trim() ? msg.trim() : null);
        setStatus("success");
        form.reset();
        return;
      }

      setErrorMessage(msg || "Something went wrong. Please try again.");
      setStatus("error");
    } catch {
      setErrorMessage("Network error. Please check your connection and try again.");
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <>
        <div className="success w-form-done" role="status">
          <div>
            <strong>{DEFAULT_SUCCESS}</strong>
            {successDetail ? (
              <p style={{ marginTop: "0.75rem", marginBottom: 0 }}>
                {successDetail}
              </p>
            ) : null}
          </div>
        </div>
        <p style={{ marginTop: "1rem" }}>
          <button
            type="button"
            className="btn w-button"
            onClick={() => {
              setStatus("idle");
              setSuccessDetail(null);
              setErrorMessage(null);
            }}
          >
            Send another message
          </button>
        </p>
      </>
    );
  }

  return (
    <>
      <form
        id="email-form"
        name="email-form"
        className="w-form"
        onSubmit={handleSubmit}
      >
        <label htmlFor="name">Name</label>
        <input
          className="input w-input"
          maxLength={256}
          name="name"
          placeholder="Enter your name"
          type="text"
          id="name"
        />
        <label htmlFor="email">Email Address</label>
        <input
          className="input w-input"
          maxLength={256}
          name="email"
          placeholder="Enter your email address"
          type="email"
          id="email"
          required
        />
        <label htmlFor="message">Your Message</label>
        <textarea
          id="message"
          name="message"
          maxLength={5000}
          placeholder="Enter your message"
          className="input w-input"
        />
        <input
          type="submit"
          className="btn w-button"
          value={status === "submitting" ? "Please wait..." : "Submit"}
          disabled={status === "submitting"}
        />
      </form>
      {status === "error" && errorMessage ? (
        <div className="error w-form-fail" role="alert">
          <div>{errorMessage}</div>
        </div>
      ) : null}
    </>
  );
}
