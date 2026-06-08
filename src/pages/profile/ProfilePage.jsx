import { useState } from "react";
import MainLayout from "../../layouts/MainLayout";
import { useAuth } from "../../context/AuthContext";
import { useSubscribers } from "../../context/SubscriberContext";

const ProfilePage = () => {
  const { user, updateProfile, upgradeToPremium } = useAuth();
  const { updateSubscriberPlan } = useSubscribers();
  const [form, setForm] = useState({
    username: user?.username || "",
    email: user?.email || "",
    avatar: user?.avatar || "",
  });
  const [saved, setSaved] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    updateProfile(form);
    setSaved(true);
  };

  const handlePremium = () => {
    upgradeToPremium();
    updateSubscriberPlan(user.username, "Premium");
    setSaved(true);
  };

  return (
    <MainLayout>
      <div className="page-heading">
        <div>
          <p className="eyebrow">Account Console</p>
          <h1>Profile</h1>
        </div>
      </div>
      <section className="profile-panel">
        <div className="profile-avatar">
          {form.avatar ? <img src={form.avatar} alt={form.username} /> : <span>{form.username.charAt(0)}</span>}
        </div>
        <div>
          <h2>{user?.username}</h2>
          <p>{user?.email || "admin@cineflow.app"}</p>
          <p className="status-pill">{user?.role}</p>
          {user?.role === "user" && <p className="status-pill">{user?.plan || "Basic"} Subscriber</p>}
        </div>
      </section>
      <form className="panel form-grid" onSubmit={handleSubmit}>
        <label>Username<input value={form.username} onChange={(event) => setForm({ ...form, username: event.target.value })} /></label>
        <label>Email<input type="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} /></label>
        <label className="full-span">Avatar URL<input value={form.avatar} onChange={(event) => setForm({ ...form, avatar: event.target.value })} /></label>
        <button className="primary-action" type="submit">Save Profile</button>
        {user?.role === "user" && (
          <button className="primary-action" type="button" onClick={handlePremium} disabled={user?.plan === "Premium"}>
            {user?.plan === "Premium" ? "Premium Active" : "Go Premium"}
          </button>
        )}
        {saved && <p>Profile saved.</p>}
      </form>
    </MainLayout>
  );
};

export default ProfilePage;
