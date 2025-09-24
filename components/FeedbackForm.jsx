import React, { useState } from "react";

export default function FeedbackForm({ onSubmitted }) {
  const [form, setForm] = useState({ name: "", email: "", feedback: "" });
  const [submitting, setSubmitting] = useState(false);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitting(true);

    const stored = JSON.parse(localStorage.getItem("feedbacks") || "[]");
    const entry = { ...form, created: new Date().toISOString() };
    stored.unshift(entry);
    localStorage.setItem("feedbacks", JSON.stringify(stored));

    await fetch("/api/feedback", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    setForm({ name: "", email: "", feedback: "" });
    setSubmitting(false);
    if (onSubmitted) onSubmitted();
  }

  return (
    <form
      style={{
        background: "#fff",
        borderRadius: "16px",
        boxShadow: "0 8px 32px rgba(60,60,60,0.1)",
        padding: "2rem 2.5rem",
        width: "100%",
        maxWidth: "400px",
        display: "flex",
        flexDirection: "column",
        gap: "1.15rem",
      }}
      onSubmit={handleSubmit}
    >
      <h2
        style={{
          textAlign: "center",
          color: "#1976d2",
          marginBottom: "1.5rem",
        }}
      >
        Mini Feedback App
      </h2>
      <input
        style={{
          padding: "0.7rem",
          borderRadius: "8px",
          border: "1px solid #90caf9",
          fontSize: "1rem",
        }}
        placeholder="Name"
        name="name"
        value={form.name}
        onChange={handleChange}
        required
      />
      <input
        style={{
          padding: "0.7rem",
          borderRadius: "8px",
          border: "1px solid #90caf9",
          fontSize: "1rem",
        }}
        placeholder="Email"
        name="email"
        type="email"
        value={form.email}
        onChange={handleChange}
        required
      />
      <textarea
        style={{
          padding: "0.7rem",
          borderRadius: "8px",
          border: "1px solid #90caf9",
          fontSize: "1rem",
          minHeight: "80px",
          resize: "vertical",
        }}
        placeholder="Feedback"
        name="feedback"
        value={form.feedback}
        onChange={handleChange}
        required
      />
      <button
        type="submit"
        disabled={submitting}
        style={{
          background: "#1976d2",
          color: "#fff",
          padding: "0.9rem",
          border: "none",
          borderRadius: "8px",
          fontSize: "1rem",
          cursor: submitting ? "not-allowed" : "pointer",
          marginTop: "0.5rem",
          fontWeight: 600,
          boxShadow: "0 2px 8px rgba(60,60,60,0.15)",
        }}
      >
        {submitting ? "Submitting..." : "Submit Feedback"}
      </button>
    </form>
  );
}
