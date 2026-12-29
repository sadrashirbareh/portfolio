import { NavLink } from 'react-router'

function Navbar() {
  return (
    <nav className="flex justify-center gap-4 p-4 text-white bg-blue-900">
      <NavLink to="/">Home</NavLink>
      <NavLink to="/about">About</NavLink>
      <NavLink to="/projects">Projects</NavLink>
      <NavLink to="/contact">Contacts</NavLink>
      
    </nav>
  )
}

export default Navbar