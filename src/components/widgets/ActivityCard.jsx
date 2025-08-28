import React from "react";
import { Clock, CheckCircle } from "lucide-react";

export default function ActivityCard() {
  // small example numbers
  const sessions = 14;
  const streak = 6;
  const minutes = 230;

  return (
    <div className="bg-white/6 backdrop-blur-md rounded-2xl p-6 shadow-lg">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-white">Recent Activity</h3>
          <p className="text-sm text-white/70">Quick glance at your practice</p>
        </div>
        <div className="text-sm text-white/60">This month</div>
      </div>

      <div className="mt-6 grid grid-cols-3 gap-4">
        <div className="p-3 bg-white/5 rounded-lg text-center">
          <div className="text-sm text-white/70">Sessions</div>
          <div className="text-2xl font-bold text-pink-400 mt-2">{sessions}</div>
          <div className="text-xs text-white/60 mt-1">completed</div>
        </div>

        <div className="p-3 bg-white/5 rounded-lg text-center">
          <div className="text-sm text-white/70">Streak</div>
          <div className="text-2xl font-bold text-purple-400 mt-2">{streak}d</div>
          <div className="text-xs text-white/60 mt-1">current</div>
        </div>

        <div className="p-3 bg-white/5 rounded-lg text-center">
          <div className="text-sm text-white/70">Minutes</div>
          <div className="text-2xl font-bold text-green-400 mt-2">{minutes}</div>
          <div className="text-xs text-white/60 mt-1">total</div>
        </div>
      </div>

      {/* mini timeline / completed indicator */}
      <div className="mt-6 flex items-center gap-3">
        <CheckCircle className="w-5 h-5 text-green-400" />
        <div>
          <div className="text-white/90 font-medium">Last session</div>
          <div className="text-xs text-white/60">Guided breathing • 12 min ago</div>
        </div>
      </div>
    </div>
  );
}
