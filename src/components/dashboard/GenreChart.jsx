import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";

const data = [
  { name: "Action", value: 38 },
  { name: "Drama", value: 24 },
  { name: "Sci-Fi", value: 23 },
  { name: "Crime", value: 15 },
];
const colors = ["#00E5FF", "#7C3AED", "#22C55E", "#F97316"];

const GenreChart = () => (
  <div className="chart-card">
    <h3>Genre Distribution Pie Chart</h3>
    <ResponsiveContainer width="100%" height={230}>
      <PieChart>
        <Pie data={data} dataKey="value" nameKey="name" innerRadius={55} outerRadius={88} paddingAngle={4}>
          {data.map((entry, index) => <Cell key={entry.name} fill={colors[index % colors.length]} />)}
        </Pie>
        <Tooltip contentStyle={{ background: "#0A0F1F", border: "1px solid #00E5FF", color: "white" }} />
      </PieChart>
    </ResponsiveContainer>
  </div>
);

export default GenreChart;
