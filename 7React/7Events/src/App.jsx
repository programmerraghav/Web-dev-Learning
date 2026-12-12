import { useState } from 'react'
import './App.css'

function App() {
  const [form, setForm] = useState({email: '', phone: 0})

  function handleClick() {
    alert('Button is clicked');
  }

  function handleHover() {
    alert("Div is hovered")
  }

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
    console.log(form)
  }

  return (
    <>
      <button onClick={handleClick} >Click Me</button>
      <div className="red" onMouseOver={handleHover}>I am a red div</div>
      <input type="email" name='email' value={form.email} onChange={handleChange} />
      <input type="number" name='phone' value={form.phone} onChange={handleChange} />
    </>
  )
}

export default App
