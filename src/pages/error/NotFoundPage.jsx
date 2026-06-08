import { Link } from "react-router-dom";

const NotFoundPage = () => (
  <main className="auth-screen">
    <section className="auth-card">
      <p className="eyebrow">404</p>
      <h1>Signal Lost</h1>
      <p className="muted">The requested CineFlow route does not exist.</p>
      <Link className="primary-action" to="/dashboard">Return to Dashboard</Link>
    </section>
  </main>
);

export default NotFoundPage;
