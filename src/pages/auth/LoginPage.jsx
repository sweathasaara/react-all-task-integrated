import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FiLock, FiUser } from "react-icons/fi";
import { useAuth } from "../../context/AuthContext";

const LoginPage = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [formData, setFormData] = useState({ username: "", password: "" });
  const [error, setError] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    const result = login(formData.username, formData.password);
    if (result.success) navigate(result.user?.role === "admin" ? "/dashboard" : "/movies");
    else setError(result.message);
  };

  return (
    <main className="auth-screen">
      <section className="auth-card">
        <p className="eyebrow">Movie Production OS</p>
        <h1>CineFlow</h1>
        <p className="muted">Admin demo: Admin123 / sara234</p>
        <form onSubmit={handleSubmit}>
          <label><FiUser /> <input required placeholder="Username" value={formData.username} onChange={(event) => setFormData({ ...formData, username: event.target.value })} /></label>
          <label><FiLock /> <input required type="password" placeholder="Password" value={formData.password} onChange={(event) => setFormData({ ...formData, password: event.target.value })} /></label>
          {error && <p className="form-error">{error}</p>}
          <button className="primary-action" type="submit">Login</button>
        </form>
        <Link to="/register">Create production account</Link>
      </section>
    </main>
  );
};

export default LoginPage;
