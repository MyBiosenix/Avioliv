import React, { useState } from 'react'
import Logo from '../assets/3.png'
import { useNavigate } from 'react-router-dom'
import '../Styles/header.css'

function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const navigate = useNavigate()

  const toggleMenu = () => {
    setIsOpen(!isOpen)
  }

  const closeMenu = (path) => {
    navigate(path)
    setIsOpen(false)
  }

  return (
    <div className="header">
      <img src={Logo} alt="Logo" />

      {/* Hamburger Icon */}
      <div className={`hamburger ${isOpen ? "active" : ""}`} onClick={toggleMenu}>
        <div className="bar bar1"></div>
        <div className="bar bar2"></div>
        <div className="bar bar3"></div>
      </div>

      <div className={`inheader ${isOpen ? 'open' : ''}`}>
        <p onClick={() => closeMenu('/')}>Home</p>
        <p onClick={() => closeMenu('/about')}>About</p>
        <p onClick={() => closeMenu('/services')}>Services</p>
        <p onClick={() => closeMenu('/packages')}>Packages</p>
        <p onClick={() => closeMenu('/reviews')}>Reviews</p>
        <p onClick={() => closeMenu('/proofs')}>Proofs & Brochures</p>
        <p onClick={() => closeMenu('/contact')}>Contact</p>
      </div>
    </div>
  )
}

export default Header
