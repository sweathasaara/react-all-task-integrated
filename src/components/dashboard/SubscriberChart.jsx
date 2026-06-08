import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

const data = [
  { month: "Jan", users: 800 },
  { month: "Feb", users: 1120 },
  { month: "Mar", users: 1580 },
  { month: "Apr", users: 2140 },
  { month: "May", users: 2780 },
  { month: "Jun", users: 3240 },
];

const SubscriberChart = () => (
  <div className="chart-card">
    <h3>Subscriber Growth Chart</h3>
    <ResponsiveContainer width="100%" height={230}>
      <BarChart data={data}>
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,.08)" />
        <XAxis dataKey="month" stroke="#94a3b8" />
        <YAxis stroke="#94a3b8" />
        <Tooltip contentStyle={{ background: "#0A0F1F", border: "1px solid #7C3AED", color: "white" }} />
        <Bar dataKey="users" fill="#7C3AED" radius={[8, 8, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  </div>
);

export default SubscriberChart;
