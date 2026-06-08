import { useEffect, useState } from "react";
import MainLayout from "../../layouts/MainLayout";
import ThemeToggle from "../../components/common/ThemeToggle";
import { useAuth } from "../../context/AuthContext";

const defaultPreferences = {
  emailAlerts: true,
  pushNotifications: true,
  passwordUpdated: "",
};

const SettingsPage = () => {
  const { logout } = useAuth();
  const [preferences, setPreferences] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("cineflow_preferences")) || defaultPreferences;
    } catch {
      return defaultPreferences;
    }
  });

  useEffect(() => {
    localStorage.setItem("cineflow_preferences", JSON.stringify(preferences));
  }, [preferences]);

  const toggle = (key) => setPreferences((current) => ({ ...current, [key]: !current[key] }));

  return (
    <MainLayout>
      <div className="page-heading">
        <div>
          <p className="eyebrow">Control Panel</p>
          <h1>Settings</h1>
        </div>
      </div>
      <div className="settings-grid">
        <section className="panel">
          <h2>Theme Settings</h2>
          <p>Switch between dark and light command modes.</p>
          <ThemeToggle />
        </section>
        <section className="panel">
          <h2>Notification Settings</h2>
          <label className="toggle-row"><input type="checkbox" checked={preferences.emailAlerts} onChange={() => toggle("emailAlerts")} /> Email Alerts</label>
          <label className="toggle-row"><input type="checkbox" checked={preferences.pushNotifications} onChange={() => toggle("pushNotifications")} /> Push Notifications</label>
        </section>
        <section className="panel">
          <h2>Security Settings</h2>
          <button onClick={() => setPreferences((current) => ({ ...current, passwordUpdated: new Date().toLocaleString() }))}>Change Password</button>
          <button onClick={logout}>Logout All Devices</button>
          {preferences.passwordUpdated && <p>Password changed at {preferences.passwordUpdated}</p>}
        </section>
      </div>
    </MainLayout>
  );
};

export default SettingsPage;
