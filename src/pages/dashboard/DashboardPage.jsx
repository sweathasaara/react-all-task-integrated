import { Link } from "react-router-dom";
import { FiCalendar, FiFilm, FiPlus, FiUsers } from "react-icons/fi";
import MainLayout from "../../layouts/MainLayout";
import ActivityFeed from "../../components/dashboard/ActivityFeed";
import GenreChart from "../../components/dashboard/GenreChart";
import MovieViewsChart from "../../components/dashboard/MovieViewsChart";
import NotificationPanel from "../../components/dashboard/NotificationPanel";
import StatCard from "../../components/dashboard/StatCard";
import SubscriberChart from "../../components/dashboard/SubscriberChart";
import WatchlistChart from "../../components/dashboard/WatchlistChart";
import { activities, notifications } from "../../data/dashboardData";
import { useAuth } from "../../context/AuthContext";
import { useMovies } from "../../context/MovieContext";
import { useSubscribers } from "../../context/SubscriberContext";
import { useTasks } from "../../context/TaskContext";

const DashboardPage = () => {
  const { user } = useAuth();
  const { movies } = useMovies();
  const { subscribers } = useSubscribers();
  const { tasks } = useTasks();
  const premiumCount = subscribers.filter((subscriber) => subscriber.plan === "Premium").length;
  const upcomingTasks = tasks.slice().sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate)).slice(0, 4);

  const stats = [
    { id: 1, title: "Total Movies", value: movies.length, icon: <FiFilm /> },
    { id: 2, title: "Total Subscribers", value: subscribers.length, icon: <FiUsers /> },
    { id: 3, title: "Premium Users", value: premiumCount, icon: "PRO" },
    { id: 4, title: "Total Tasks", value: tasks.length, icon: <FiCalendar /> },
  ];

  return (
    <MainLayout>
      <div className="page-heading">
        <div>
          <p className="eyebrow">Cyber-Tech Command Center</p>
          <h1>CineFlow Dashboard</h1>
        </div>
      </div>

      <div className="stats-grid">
        {stats.map((item) => <StatCard key={item.id} title={item.title} value={item.value} icon={item.icon} />)}
      </div>

      <div className="quick-actions">
        <Link to="/movies"><FiFilm /> Explore Movies</Link>
        <Link to="/tasks"><FiCalendar /> Open Task Board</Link>
        {user?.role === "admin" && <Link to="/movies/add"><FiPlus /> Add Movie</Link>}
      </div>

      <div className="charts-grid">
        <MovieViewsChart />
        <SubscriberChart />
        <GenreChart />
        <WatchlistChart />
      </div>

      <div className="dashboard-bottom">
        <ActivityFeed activities={activities} />
        <NotificationPanel notifications={notifications} />
        <section className="panel">
          <h3>Upcoming Deadlines</h3>
          {upcomingTasks.map((task) => (
            <div className="deadline-row" key={task.id}>
              <span>{task.title}</span>
              <strong>{task.dueDate}</strong>
            </div>
          ))}
        </section>
      </div>
    </MainLayout>
  );
};

export default DashboardPage;
