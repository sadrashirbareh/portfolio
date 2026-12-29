import { NavLink } from 'react-router'

function linkClass({isActive}:{isActive:boolean}){
    return isActive? 'font-bold underline' : 'text-blue-200 hover:text-white'
}
function Navbar() {
  return (
    <nav className="flex justify-center gap-4 p-4 text-white bg-blue-900">
      <NavLink to="/" className={linkClass}>Home</NavLink>
      <NavLink to="/about" className={linkClass}>About</NavLink>
      <NavLink to="/projects" className={linkClass}>Projects</NavLink>
      <NavLink to="/contact" className={linkClass}>Contact</NavLink>
      
    </nav>
  )
}

export default Navbar