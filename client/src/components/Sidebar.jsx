import { Link, useLocation } from "react-router-dom";

function Sidebar() {
  const location = useLocation();

  const menu = [
    { name: "Dashboard", path: "/" },
    { name: "Clients", path: "/clients" },
    { name: "Subscriptions", path: "/subscription" },
    { name: "Sessions", path: "/sessions" },
    { name: "Payments", path: "/payments" },
    { name: "Reports", path: "/reports" },
  ];

  return (
    <div className="sidebar">
      <h2>KineticAge</h2>

      <ul>
        {menu.map((item) => (
          <li
            key={item.path}
            className={location.pathname === item.path ? "active" : ""}
          >
            <Link to={item.path}>{item.name}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Sidebar;