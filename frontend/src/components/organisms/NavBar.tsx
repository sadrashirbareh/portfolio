import { NavLink } from 'react-router'
import { useState } from 'react'
function linkClass({isActive}:{isActive:boolean}){
    return isActive? 'font-bold underline' : 'text-blue-200 hover:text-white'
}

function Navbar() {
  function closeMenu(){
    setIsOpen(false)
  }
  const [isOpen, setIsOpen] = useState(false);
  return (
    <nav className="flex flex-col items-center gap-4 p-4 text-white bg-blue-900">
      <button className='sm:hidden' type='button' onClick={() =>setIsOpen(!isOpen)}>Menu</button>
      <div className={`${isOpen ? 'flex' : 'hidden '} flex-col items-center gap-4 sm:flex sm:flex-row`}>
        <NavLink onClick={closeMenu} to="/" className={linkClass}>Home</NavLink>
        <NavLink onClick={closeMenu} to="/about" className={linkClass}>About</NavLink>
        <NavLink onClick={closeMenu} to="/projects" className={linkClass}>Projects</NavLink>
        <NavLink onClick={closeMenu} to="/contact" className={linkClass}>Contact</NavLink>
      </div>
      
    </nav>
  )
}

export default Navbar