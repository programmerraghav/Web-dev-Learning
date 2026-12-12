import { useState } from 'react'
import './App.css'
import About from './Components/About'
import Home from './Components/Home'
import Contact from './Components/Contact'
import Navbar from './Components/Navbar'
import User from './Components/User.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'

function App() {
  const [count, setCount] = useState(0)
  const Routes = createBrowserRouter([
    {
      path: "/",
      element: <><Navbar /><Home /></>
    },
    {
      path: "/about",
      element: <><Navbar /><About /></>
    },
    {
      path: "/contact",
      element: <><Navbar /><Contact /></>
    },
    {
      path: "/user/:username",
      element: <><Navbar /><User /></>
    },
  ])

  return (
    <>
      <RouterProvider router={Routes} />
    </>
  )
}

export default App
