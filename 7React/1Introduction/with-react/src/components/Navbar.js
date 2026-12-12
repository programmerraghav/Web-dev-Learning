import React from 'react'

const Navbar = (props) => {
  return (
    <div>
      <ul>
        <div className="summary">{props.logoContext}</div>
        <li>Home</li>
        <li>About</li>
        <li>Contact us</li>
      </ul>
    </div>
  )
}

export default Navbar
