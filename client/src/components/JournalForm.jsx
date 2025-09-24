import React, { useState } from "react";

const JournalForm = ({ onSubmit }) => {
  const [content, setContent] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!content.trim()) return;

    console.log("Submitting content:", content); // Debug log

    try {
      const response = await fetch("http://localhost:5000/api/journals", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ content }),
      });

      if (response.ok) {
        const data = await response.json();
        console.log("Journal saved:", data);
        setContent("");
        if (onSubmit) onSubmit(data); // Optional callback to refresh list
      } else {
        const errorText = await response.text();
        console.error("Failed to submit journal:", errorText);
      }
    } catch (error) {
      console.error("Error while submitting journal:", error);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        rows="4"
        cols="50"
        placeholder="Write your thoughts..."
      />
      <button type="submit">Submit</button>
    </form>
  );
};

export default JournalForm;

