import { Link } from "react-router-dom"




const Navbar = () => {
  return (
    <div>
        <Link to="/">Register</Link>
        <Link to="/login">login</Link>
        <Link to="/Dashboard">Dashboard</Link>
      
    
    </div>
  )
}

export default Navbar