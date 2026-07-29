import { Link, useNavigate, useLocation } from "react-router-dom";
import Button from "../ui/Button";

export default function Navbar({ variant = "light", showCta = true }) {
  const navigate = useNavigate();
  const location = useLocation();
  const isDark = variant === "dark";

  const handleCreate = () => {
    if (location.pathname === "/") {
      document.getElementById("create-room-trigger")?.click();
      return;
    }
    navigate("/");
  };

  return (
    <header className={`navbar ${isDark ? "navbar-dark" : ""}`}>
      <div className="container navbar-inner">
        <Link to="/" className="navbar-brand">
          Vapour
        </Link>

        <nav className="navbar-links">
          <Link to="/about" className="navbar-link">
            About
          </Link>
          <Link to="/contact" className="navbar-link">
            Contact
          </Link>
        </nav>

        {showCta && (
          <Button
            variant={isDark ? "ghost-dark" : "ghost"}
            className="navbar-cta"
            onClick={handleCreate}
          >
            Create room
          </Button>
        )}
      </div>
    </header>
  );
}
