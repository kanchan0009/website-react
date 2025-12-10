import React from 'react'
import './Navbar.css'
import logo from '../../assets/logo.png'

const Navbar = () => {
  return (
   <nav className='container'>
    <img src={logo} alt="" className='logo' />
    <ul>
        <li>Home</li>
        <li>Program</li>
        <li>Aout Us</li>
        <li>Campus</li>
        <li>Testimonial</li>
        <li><button className='btn'>Conatct Us</button></li>
    </ul>
   </nav>
  )
}

export default Navbar
