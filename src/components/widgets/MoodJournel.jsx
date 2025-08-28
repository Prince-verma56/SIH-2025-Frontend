import React from "react";

// Mood Journal Widget
export function MoodJournal() {
  return (
    <div className="p-4 bg-white rounded-2xl shadow-md">
      <h2 className="text-lg font-semibold mb-2">Mood Journal</h2>
      <textarea
        placeholder="Write about your day..."
        className="w-full h-24 border rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
      />
      <button className="mt-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600">
        Save Entry
      </button>
    </div>
  );
}

// Relaxation Tools Widget
export function RelaxationTools() {
  return (
    <div className="p-4 bg-white rounded-2xl shadow-md">
      <h2 className="text-lg font-semibold mb-2">Relaxation Tools</h2>
      <ul className="space-y-2">
        <li className="p-2 bg-blue-50 rounded-lg hover:bg-blue-100 cursor-pointer">
          Breathing Exercise
        </li>
        <li className="p-2 bg-blue-50 rounded-lg hover:bg-blue-100 cursor-pointer">
          Meditation Sounds
        </li>
        <li className="p-2 bg-blue-50 rounded-lg hover:bg-blue-100 cursor-pointer">
          Binaural Beats
        </li>
      </ul>
    </div>
  );
}

// Progress Insights Widget
export function ProgressInsights() {
  return (
    <div className="p-4 bg-white rounded-2xl shadow-md">
      <h2 className="text-lg font-semibold mb-2">Progress & Insights</h2>
      <div className="w-full bg-gray-200 rounded-full h-4">
        <div className="bg-green-500 h-4 rounded-full w-[70%]"></div>
      </div>
      <p className="mt-2 text-sm text-gray-600">70% consistency this month</p>
    </div>
  );
}
