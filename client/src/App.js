import React from "react";
import JournalForm from "./components/JournalForm";
import JournalList from "./components/JournalList";
import FaceCapture from './components/FaceCapture';

function App() {
  return (
    <div className="min-h-screen bg-gray-100 p-4">
      <h1 className="text-3xl font-bold text-center mb-6">🧠 MindTrace</h1>
      <JournalForm />
      <JournalList />
      <FaceCapture />
    </div>
  );
}

export default App;



