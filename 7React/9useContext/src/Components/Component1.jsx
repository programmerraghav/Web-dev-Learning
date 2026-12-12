import React from 'react'
import { counterContext } from '../Context/Context'

const Component1 = () => {
    const value = React.useContext(counterContext)
  return (
    <div>
      {value.count}
    </div>
  )
}

export default Component1
