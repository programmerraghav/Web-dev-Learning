import React from 'react'
import { useSelector } from 'react-redux'

const Navbar = () => {
    const count = useSelector((state) => state.counter.value)
  return (
    <>
      The count is {count}.
    </>
  )
}

export default Navbar
