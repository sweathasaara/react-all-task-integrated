import { Line, LineChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

const data = [
  { week: "W1", adds: 120 },
  { week: "W2", adds: 190 },
  { week: "W3", adds: 260 },
  { week: "W4", adds: 420 },
  { week: "W5", adds: 510 },
];

const WatchlistChart = () => (
  <div className="chart-card">
    <h3>Watchlist Analytics</h3>
    <ResponsiveContainer width="100%" height={230}>
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,.08)" />
        <XAxis dataKey="week" stroke="#94a3b8" />
        <YAxis stroke="#94a3b8" />
        <Tooltip contentStyle={{ background: "#0A0F1F", border: "1px solid #22C55E", color: "white" }} />
        <Line type="monotone" dataKey="adds" stroke="#22C55E" strokeWidth={3} dot={{ fill: "#22C55E" }} />
      </LineChart>
    </ResponsiveContainer>
  </div>
);

export default WatchlistChart;
