import React, { useEffect } from 'react'

const Navbar = ({ color }) => {

  // Case 1: Run on every render
  useEffect(() => {
    alert("Hey i will run on every render")
  })

  // Case 2: Run only on first render
  useEffect(() => {
    alert("Hey welcome to my site");
  }, [])

  // Case 3: Run only when certain values changes
  useEffect(() => {
    alert("color updated");
  }, [color])

  // Example of Cleanup Function
    useEffect(() => {
      alert("this is unmounting hook")
      return () => {
        alert("Component is unmounted");
      }
    }, [])

  return (
    <div style={{backgroundColor: color}}>
      I am a navbar of {color} color hehe.
    </div>
  )
}

export default Navbar
