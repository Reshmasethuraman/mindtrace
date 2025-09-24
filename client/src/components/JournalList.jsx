import React, { useEffect, useState } from "react";

const JournalList = () => {
  const [entries, setEntries] = useState([]);

  useEffect(() => {
    const fetchEntries = async () => {
      try {
        const response = await fetch("http://localhost:5000/api/journals");
        const data = await response.json();
        setEntries(data);
      } catch (error) {
        console.error("Error fetching journal entries:", error);
      }
    };

    fetchEntries();
  }, []);

  return (
    <div className="max-w-xl mx-auto mt-8 space-y-4">
      <h2 className="text-2xl font-bold mb-4 text-center">Your Journal Entries</h2>
      {entries.length === 0 ? (
        <p className="text-center text-gray-600">No entries yet.</p>
      ) : (
        entries.map((entry) => (
          <div key={entry._id} className="border rounded-lg p-4 shadow-md">
            <p className="text-gray-800 mb-2">{entry.content}</p>
            <div className="text-sm text-gray-600 flex justify-between">
              <span>Sentiment: <strong>{entry.sentiment}</strong></span>
              <span>{new Date(entry.date).toLocaleString()}</span>
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default JournalList;

