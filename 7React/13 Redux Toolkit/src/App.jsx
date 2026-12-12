import { useSelector, useDispatch } from 'react-redux'
import { decrement, increment, multiply } from './features/counter/counterSlice'
import './App.css'
import Navbar from './Navbar/Navbar'
import { Counter } from './features/counter/counter'

function App() {
  const count = useSelector((state) => state.counter.value)

  return (
    <>
      <Navbar/>
      <Counter/>
    </>
  )
}

export default App
