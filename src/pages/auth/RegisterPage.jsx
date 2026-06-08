import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FiMail, FiLock, FiUser } from "react-icons/fi";
import { useAuth } from "../../context/AuthContext";

const RegisterPage = () => {
  const navigate = useNavigate();
  const { register } = useAuth();
  const [formData, setFormData] = useState({ username: "", email: "", password: "" });
  const [error, setError] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    const result = register(formData);
    if (result.success) navigate("/");
    else setError(result.message);
  };

  return (
    <main className="auth-screen">
      <section className="auth-card">
        <p className="eyebrow">Join CineFlow</p>
        <h1>Register</h1>
        <form onSubmit={handleSubmit}>
          <label><FiUser /> <input required placeholder="Username" value={formData.username} onChange={(event) => setFormData({ ...formData, username: event.target.value })} /></label>
          <label><FiMail /> <input required type="email" placeholder="Email" value={formData.email} onChange={(event) => setFormData({ ...formData, email: event.target.value })} /></label>
          <label><FiLock /> <input required minLength="4" type="password" placeholder="Password" value={formData.password} onChange={(event) => setFormData({ ...formData, password: event.target.value })} /></label>
          {error && <p className="form-error">{error}</p>}
          <button className="primary-action" type="submit">Register</button>
        </form>
        <Link to="/">Back to login</Link>
      </section>
    </main>
  );
};

export default RegisterPage;
