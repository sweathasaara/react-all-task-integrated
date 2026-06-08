import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FiLogOut, FiUser } from "react-icons/fi";
import { useAuth } from "../../context/AuthContext";

const ProfileDropdown = () => {
  const [open, setOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <div className="profile-dropdown">
      <button className="profile-trigger" onClick={() => setOpen((value) => !value)}>
        <span className="avatar-chip">{user?.avatar ? <img src={user.avatar} alt="" /> : user?.username?.charAt(0)}</span>
        <span>{user?.username}</span>
      </button>

      {open && (
        <div className="dropdown-menu">
          <p>{user?.role === "admin" ? "Admin Command" : "Production User"}</p>
          <button onClick={() => navigate("/profile")}><FiUser /> Profile</button>
          <button onClick={handleLogout}><FiLogOut /> Logout</button>
        </div>
      )}
    </div>
  );
};

export default ProfileDropdown;
