import { NavLink } from "react-router-dom";

function NavBar({ savedCount = 0, darkMode, setDarkMode }) {
  return (
    <nav className="navbar">
      <NavLink to="/">Home</NavLink>

      <NavLink to="/saved">
        Saved {savedCount > 0 && `(${savedCount})`}
      </NavLink>

      {/* DARK MODE TOGGLE */}
      <button
        className="toggle-btn"
        onClick={() => setDarkMode(!darkMode)}
      >
        {darkMode ? "☀️ Light" : "🌙 Dark"}
      </button>
    </nav>
  );
}

export default NavBar;