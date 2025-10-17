import { Link } from "react-router-dom";
import './Navbar.css';

function Navbar() {
  return (
    <nav>
      <h1>AlgoRank</h1>
      <ul>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/problems">Problems</Link></li>
        <li><Link to="/leaderboard">Leaderboard</Link></li>
        <li><Link to="/profile">Profile</Link></li>
        <li><Link to="/auth">Login</Link></li>
      </ul>
    </nav>
  );
}

export default Navbar;
