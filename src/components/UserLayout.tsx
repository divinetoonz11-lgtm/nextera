import React from "react";
import UserSidebar from "./UserSidebar";
import "../App.css";

function UserLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="user-panel-layout">
      <UserSidebar />

      <main className="user-panel-content">
        {children}
      </main>
    </div>
  );
}

export default UserLayout;