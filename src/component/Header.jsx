import{NavLink} from "react-router-dom"
function Header() {
    return (
      <div>
        <nav>
        <NavLink to="/">Home</NavLink>
        <br />
        <NavLink to="/about">About</NavLink>
        <br />
        <NavLink to="/contactes">Contactes</NavLink>
        <br />
        </nav>
      </div>
    );
  }
  
  export default Header;