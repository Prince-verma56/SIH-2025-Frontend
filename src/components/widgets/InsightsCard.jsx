import React from "react";

/**
 * Uses CSS conic-gradient for a donut chart (no external libs).
 */
export default function InsightsCard() {
  // example breakdown values (must add up to 100)
  const data = [
    { label: "Meditation", value: 40, color: "#ec4899" },
    { label: "Journaling", value: 25, color: "#8b5cf6" },
    { label: "Therapy", value: 20, color: "#06b6d4" },
    { label: "Sleep", value: 15, color: "#22c55e" },
  ];

  const gradient = data
    .map((d, i) => `${d.color} ${data.slice(0, i).reduce((s, x) => s + x.value, 0)}% ${data.slice(0, i + 1).reduce((s, x) => s + x.value, 0)}%`)
    .join(", ");

  return (
    <div className="bg-white/6 backdrop-blur-md rounded-2xl p-6 shadow-lg flex flex-col md:flex-row gap-6 items-center">
      <div
        className="w-36 h-36 rounded-full flex items-center justify-center shrink-0"
        style={{
          background: `conic-gradient(${data.map((d, i) => `${d.color} ${data.slice(0, i).reduce((s, x) => s + x.value, 0)}% ${data.slice(0, i + 1).reduce((s, x) => s + x.value, 0)}%`).join(", ")})`,
        }}
      >
        <div className="w-20 h-20 rounded-full bg-white/6 flex items-center justify-center text-white/90">
          <div className="text-sm">Activity</div>
          <div className="text-2xl font-bold mt-1">72%</div>
        </div>
      </div>

      <div className="flex-1">
        <h3 className="text-lg font-semibold text-white">Activity Balance</h3>
        <p className="text-sm text-white/70 mt-1">How you spent your wellness time</p>

        <div className="mt-4 grid grid-cols-1 gap-3">
          {data.map((d) => (
            <div key={d.label} className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="w-3 h-3 rounded-full" style={{ background: d.color }} />
                <div className="text-white/90">{d.label}</div>
              </div>
              <div className="text-white/80">{d.value}%</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
