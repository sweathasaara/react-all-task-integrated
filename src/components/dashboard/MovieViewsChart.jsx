import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

const data = [
  { month: "Jan", views: 420 },
  { month: "Feb", views: 680 },
  { month: "Mar", views: 820 },
  { month: "Apr", views: 1050 },
  { month: "May", views: 1320 },
  { month: "Jun", views: 1510 },
];

const MovieViewsChart = () => (
  <div className="chart-card">
    <h3>Movie Views Chart</h3>
    <ResponsiveContainer width="100%" height={230}>
      <AreaChart data={data}>
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,.08)" />
        <XAxis dataKey="month" stroke="#94a3b8" />
        <YAxis stroke="#94a3b8" />
        <Tooltip contentStyle={{ background: "#0A0F1F", border: "1px solid #00E5FF", color: "white" }} />
        <Area type="monotone" dataKey="views" stroke="#00E5FF" fill="#00E5FF33" />
      </AreaChart>
    </ResponsiveContainer>
  </div>
);

export default MovieViewsChart;
