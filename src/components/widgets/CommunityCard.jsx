import React from "react";
import { Users, MessageSquare } from "lucide-react";

const avatars = [
  "https://i.pravatar.cc/40?img=4",
  "https://i.pravatar.cc/40?img=5",
  "https://i.pravatar.cc/40?img=6",
];

export default function CommunityCard() {
  return (
    <div className="bg-white/6 backdrop-blur-md rounded-2xl p-6 shadow-lg flex flex-col justify-between">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div className="rounded-full w-10 h-10 bg-gradient-to-br from-pink-500 to-purple-600 flex items-center justify-center text-white">
            <Users className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white">Community</h3>
            <p className="text-sm text-white/70">Connect with others & share</p>
          </div>
        </div>

        <button className="px-3 py-1 bg-white/10 rounded-full text-white/90 text-sm hover:bg-white/20">
          Join
        </button>
      </div>

      <div className="mt-6 flex items-center justify-between">
        <div className="flex -space-x-3">
          {avatars.map((a, i) => (
            <img key={i} src={a} className="w-10 h-10 rounded-full border-2 border-white/10" alt="member" />
          ))}
        </div>

        <div className="text-right">
          <div className="text-lg font-bold text-white">230k+</div>
          <div className="text-xs text-white/60">members</div>
        </div>
      </div>

      <div className="mt-6 flex items-center gap-3">
        <MessageSquare className="w-4 h-4 text-white/70" />
        <input
          placeholder="Share how you feel..."
          className="flex-1 bg-white/4 rounded-full px-4 py-2 text-white placeholder-white/60 outline-none"
        />
        <button className="ml-2 px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-500 rounded-full text-white">
          Post
        </button>
      </div>
    </div>
  );
}
