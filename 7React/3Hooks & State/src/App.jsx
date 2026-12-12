import React, { useState } from 'react'

const App = () => {
  let [count, setCount] = useState(0);
  return (
    <div>
      <div>
        the count is {count}.
      </div>
      <button onClick={()=>{setCount(count++)}}>Increase Count</button>
      <button onClick={()=>{setCount(count--)}}>Decrease Count</button>
    </div>
  )
}

export default App
