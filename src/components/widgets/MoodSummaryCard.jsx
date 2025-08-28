import React from "react";
import { Smile, Clock } from "lucide-react";

export default function MoodSummaryCard() {
  // static sparkline points (example)
  const points = "0,20 20,10 40,40 60,15 80,30 100,20";
  return (
    <div className="bg-white/6 backdrop-blur-md rounded-2xl p-6 shadow-lg">
      <div className="flex items-start justify-between">
        <div>
          <div className="flex items-center gap-3">
            <div className="rounded-full w-10 h-10 bg-gradient-to-br from-pink-500 to-purple-600 flex items-center justify-center text-white">
              <Smile className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-white">Mood Summary</h3>
              <p className="text-sm text-white/70">Average mood this week</p>
            </div>
          </div>
        </div>

        <div className="text-right">
          <div className="text-3xl font-bold text-white">😊 Good</div>
          <div className="text-xs text-white/60 flex items-center gap-2 mt-1">
            <Clock className="w-3 h-3" /> Last updated: Today
          </div>
        </div>
      </div>

      {/* sparkline */}
      <div className="mt-6">
        <svg viewBox="0 0 100 50" className="w-full h-16">
          <polyline
            points={points}
            fill="none"
            stroke="rgba(168,85,247,0.9)"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ filter: "drop-shadow(0 4px 8px rgba(122,28,246,0.18))" }}
          />
          <polyline
            points={points}
            fill="none"
            stroke="rgba(255,92,150,0.12)"
            strokeWidth="10"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <div className="mt-2 flex justify-between text-xs text-white/60">
          <span>Mon</span>
          <span>Sun</span>
        </div>
      </div>
    </div>
  );
}
