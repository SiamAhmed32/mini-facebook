"use client";
import React, { useEffect, useState } from "react";
import FeedbackForm from "./FeedbackForm";

export default function FeedbackPage() {
  const [feedbacks, setFeedbacks] = useState([]);

  function loadFeedbacks() {
    const local = JSON.parse(localStorage.getItem("feedbacks") || "[]");
    setFeedbacks(local);
  }

  useEffect(() => {
    async function fetchFeedbacks() {
     
      const res = await fetch("/api/feedback");
      if (res.ok) {
        const apiFeedbacks = await res.json();
        setFeedbacks(apiFeedbacks);
      }
    }
    fetchFeedbacks();
  }, []);

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #e3f2fd 0%, #fce4ec 100%)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        padding: "2rem",
      }}
    >
      <FeedbackForm onSubmitted={loadFeedbacks} />
      <div style={{ marginTop: "2rem", width: "100%", maxWidth: "400px" }}>
        <h3
          style={{
            textAlign: "center",
            marginBottom: "1rem",
            color: "#0d47a1",
          }}
        >
          Submitted Feedback
        </h3>
        {feedbacks.length === 0 && (
          <p style={{ textAlign: "center", color: "#666" }}>
            No feedbacks yet.
          </p>
        )}
        {feedbacks.map((fb, idx) => (
          <div
            key={idx}
            style={{
              background: "#fff",
              borderRadius: "8px",
              boxShadow: "0 2px 8px rgba(60,60,60,0.08)",
              marginBottom: "1rem",
              padding: "1rem",
            }}
          >
            <strong>{fb.name}</strong>
            <div style={{ fontSize: "0.92em", color: "#666" }}>{fb.email}</div>
            <p style={{ margin: "0.7em 0" }}>{fb.feedback}</p>
            <small style={{ color: "#888" }}>
              {new Date(fb.created).toLocaleString()}
            </small>
          </div>
        ))}
      </div>
    </div>
  );
}
