"use client";
import { useState } from "react";

/** No mailing-list service is connected yet, so say so instead of pretending the address was saved. */
export default function Newsletter() {
  const [message, setMessage] = useState("");
  return (
    <section className="newsletter" aria-labelledby="news-title">
      <h2 id="news-title">Letters on fragrance</h2>
      <p>New arrivals and notes from the boutique.</p>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          setMessage("Subscriptions are not open yet. Your address has not been saved.");
        }}
      >
        <input type="email" required placeholder="Your email address" aria-label="Email address" />
        <button type="submit">Subscribe</button>
      </form>
      <p className="form-note" role="status">{message}</p>
    </section>
  );
}
