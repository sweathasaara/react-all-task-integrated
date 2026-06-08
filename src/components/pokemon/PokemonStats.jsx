const PokemonStats = ({ stats }) => {
  return (
    <div className="stat-bars">
      {stats.map((stat) => (
        <div key={stat.stat.name}>
          <span>{stat.stat.name}</span>
          <meter min="0" max="160" value={stat.base_stat} />
          <strong>{stat.base_stat}</strong>
        </div>
      ))}
    </div>
  );
};

export default PokemonStats;
