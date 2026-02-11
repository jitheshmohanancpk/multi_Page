import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav className="bg-slate-800 p-4 text-white flex gap-6">
      <NavLink to="/" className={({ isActive }) => isActive ? "text-yellow-400 font-bold" : ""}>Home</NavLink>
      <NavLink to="/about" className={({ isActive }) => isActive ? "text-yellow-400 font-bold" : ""}>About</NavLink>
      <NavLink to="/users" className={({ isActive }) => isActive ? "text-yellow-400 font-bold" : ""}>Users</NavLink>
    </nav>
  );
}
export default Navbar;