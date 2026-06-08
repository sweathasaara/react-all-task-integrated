const PriorityBadge = ({ priority }) => {

  const colors = {
    High: "red",
    Medium: "orange",
    Low: "green"
  };

  return (
    <span
      style={{
        background: colors[priority],
        color: "white",
        padding: "4px 8px",
        borderRadius: "5px"
      }}
    >
      {priority}
    </span>
  );
};

export default PriorityBadge;