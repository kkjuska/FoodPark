import { Link } from "react-router-dom"
import './Navbar.css'
function Navbar() {
  return (
    <nav className="navbar">
        <Link to="/">Home</Link>
        <Link to="/tabata">Tabata</Link>
        <Link to="/taberna">Taberna</Link>
        <Link to="/cereal">Cereal</Link>
    </nav>
  )
}

export default Navbar
