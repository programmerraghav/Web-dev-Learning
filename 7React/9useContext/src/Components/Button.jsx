import React from 'react'
import Component1 from './Component1'
import { counterContext } from '../Context/Context'

const Button = () => {
    const value = React.useContext(counterContext)
    return (
        <div>
            <button onClick={() => value.setCount((count) => count + 1)}><span>{Component1}<Component1 /></span>I am a button</button>
        </div>
    )
}

export default Button