import React, { useEffect, useState } from "react";
import UserLayout from "../components/UserLayout";
import "../App.css";

const API_URL = "http://127.0.0.1:5000";

function UserNotificationsPage() {
  const [notifications, setNotifications] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadNotifications = async () => {
      try {
        const token = localStorage.getItem("nextera_token");

        const res = await fetch(`${API_URL}/api/user/notifications`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const data = await res.json();

        if (data.success) {
          setNotifications(data.notifications);
        }
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    loadNotifications();
  }, []);

  return (
    <UserLayout>
      <div className="panel-page-header">
        <div>
          <h1>Notifications</h1>
          <p>Your latest account, reward and system updates.</p>
        </div>

        <div className="panel-badge">User Alerts</div>
      </div>

      <div className="panel-card-grid">
        <div className="panel-card">
          <span>Total Notifications</span>
          <h2>{notifications.length}</h2>
          <button>All Alerts</button>
        </div>

        <div className="panel-card">
          <span>Unread</span>
          <h2>{notifications.filter((item) => !item.isRead).length}</h2>
          <button>Unread Alerts</button>
        </div>

        <div className="panel-card">
          <span>Read</span>
          <h2>{notifications.filter((item) => item.isRead).length}</h2>
          <button>Read Alerts</button>
        </div>

        <div className="panel-card">
          <span>Status</span>
          <h2>Live</h2>
          <button>Notification Center</button>
        </div>
      </div>

      <div className="panel-box">
        <h2>Notification List</h2>

        {loading ? (
          <div className="wallet-note">Loading notifications...</div>
        ) : notifications.length > 0 ? (
          notifications.map((item, index) => (
            <div className="panel-row" key={index}>
              <span>
                <strong>{item.title}</strong>
                <br />
                {item.message}
              </span>

              <strong>{item.isRead ? "Read" : "Unread"}</strong>
            </div>
          ))
        ) : (
          <div className="panel-row">
            <span>Status</span>
            <strong>No notifications yet.</strong>
          </div>
        )}
      </div>
    </UserLayout>
  );
}

export default UserNotificationsPage;