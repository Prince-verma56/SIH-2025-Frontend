import React, { useState } from "react";
import Sidebar from "./Sidebar";
import Header from "./Header";
import Content from "./Content";

export default function Dashboard() {
  const [activePage, setActivePage] = useState("overview");

  return (
    <div className="flex h-screen w-screen bg-gray-100 text-gray-900">
      {/* Sidebar */}
      <Sidebar activePage={activePage} setActivePage={setActivePage} />

      {/* Main Section */}
      <div className="flex-1 flex flex-col">
        <Header />
        <Content activePage={activePage} />
      </div>
    </div>
  );
}
