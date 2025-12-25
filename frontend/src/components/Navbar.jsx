import { Link, NavLink } from "react-router";
import {
  FaPlane,
  FaHotel,
  FaMapMarkedAlt,
  FaUserTie,
  FaBlog,
} from "react-icons/fa";
import { useContext } from "react";
import { AuthContext } from "../provider/AuthProvider";

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  return (
    <div className="navbar bg-base-100 shadow-md sticky top-0 z-50">
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />
            </svg>
          </div>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-[1] mt-3 w-52 p-2 shadow"
          >
            <li>
              <NavLink to="/tickets">
                <FaPlane className="inline" /> Tickets
              </NavLink>
            </li>
            <li>
              <NavLink to="/hotels">
                <FaHotel className="inline" /> Hotels
              </NavLink>
            </li>

            <li>
              <NavLink to="/packages">
                <FaMapMarkedAlt className="inline" /> Tour Packages
              </NavLink>
            </li>
            <li>
              <NavLink to="/guides">
                <FaUserTie className="inline" /> Tour Guides
              </NavLink>
            </li>
          </ul>
        </div>
        <Link to="/" className="btn btn-ghost text-xl font-bold text-secondary">
          🌸 Daisy Dale
        </Link>
      </div>
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1 gap-1">
          <li>
            <NavLink to="/tickets" className="flex items-center gap-2">
              <FaPlane /> Tickets
            </NavLink>
          </li>
          <li>
            <NavLink to="/hotels" className="flex items-center gap-2">
              <FaHotel /> Hotels
            </NavLink>
          </li>
          <li>
            <NavLink to="/packages" className="flex items-center gap-2">
              <FaMapMarkedAlt /> Tour Packages
            </NavLink>
          </li>
          <li>
            <NavLink to="/guides">
              <FaUserTie className="inline" /> Tour Guides
            </NavLink>
          </li>
        </ul>
      </div>
      <div className="navbar-end gap-2">
        {user ? (
          <>
            <Link to="/profile" className="btn btn-ghost btn-sm">
              Profile
            </Link>
            <button
              onClick={logout}
              className="btn btn-secondary btn-sm text-white"
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="btn btn-ghost btn-sm">
              Login
            </Link>
            <Link
              to="/register"
              className="btn btn-secondary btn-sm text-white"
            >
              Register
            </Link>
          </>
        )}
      </div>
    </div>
  );
};
export default Navbar;
