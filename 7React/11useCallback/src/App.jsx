import { useCallback, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './Components/Navbar'

function App() {
  const [count, setCount] = useState(0)
  const [count2, setCount2] = useState(0)
  const [count3, setCount3] = useState(0)
  const [adjective, setAdjective] = useState("good")
  const getAdjective2 = useCallback(
    () => {
      return "another" + count2;
    }, [count2])
  const getAdjective1 = useCallback(
    () => {
      return "another" + count;
    }, [count])
  const getAdjective3 = useCallback(
    () => {
      return "another" + count3;
    }, [])


  return (
    <>
      <Navbar adjective={adjective} getAdjective1={getAdjective1} getAdjective2={getAdjective2} getAdjective3={getAdjective3} setAdjective={setAdjective} />
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <button onClick={() => setCount2((count2) => count2 + 1)}>
          count2 is {count2}
        </button>
        <button onClick={() => setCount3((count3) => count3 + 1)}>
          count3 is {count3}
        </button>
        <p>
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  )
}

export default App
