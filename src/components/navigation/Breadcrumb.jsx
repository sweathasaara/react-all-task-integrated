import { useLocation } from "react-router-dom";

const Breadcrumb = () => {
  const location = useLocation();

  const pathnames = location.pathname
    .split("/")
    .filter(Boolean);

  return (
    <div className="breadcrumb">

      <span>Dashboard</span>

      {pathnames.map((item, index) => (
        <span key={index}>
          {" > "}
          {item}
        </span>
      ))}

    </div>
  );
};

export default Breadcrumb;