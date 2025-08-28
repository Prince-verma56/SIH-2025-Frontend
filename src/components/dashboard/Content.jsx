import React from "react";
import MoodSummaryCard from "../widgets/MoodSummaryCard";
import InsightsCard from "../widgets/InsightsCard";
import ActivityCard from "../widgets/ActivityCard";
import CommunityCard from "../widgets/CommunityCard";

export default function Content({ activePage }) {
  return (
    <main className="p-6 overflow-y-auto flex-1">
      {activePage === "overview" && (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          <MoodSummaryCard />
          <InsightsCard />
          <ActivityCard />
          <CommunityCard />
        </div>
      )}

      {activePage === "analytics" && <div>📊 Analytics / Insights</div>}
      {activePage === "mood" && <div>🧠 Mood Tracker Section</div>}
      {activePage === "community" && <div>🌍 Community Section</div>}
      {activePage === "settings" && <div>⚙️ Settings</div>}
    </main>
  );
}
