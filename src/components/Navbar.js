import React from 'react'
import {Link} from 'react-router-dom'
const Navbar = () => {
  return (
    <div className='Navbar'>
      <h3>Sweet Bakers</h3>
      <ul className='ul'>
        <li className='li'><Link to='/'>Home</Link></li>
        <li className='li'><Link to='/Contact'>Contact</Link></li>
        <li className='li'><Link to='/About'>About</Link></li>
        <li className='li'><Link to='/Counter'>Counter</Link></li>
        <li className='li'><Link to='/UserDetails'>API</Link></li>
        <li className='li'><Link to='/Es6'>ES6</Link></li>



      </ul>
    </div>
  )
}

export default Navbar
