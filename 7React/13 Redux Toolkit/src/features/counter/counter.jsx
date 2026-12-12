import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { decrement, increment, multiply } from './counterSlice'

export function Counter() {
  const count = useSelector((state) => state.counter.value)
  const dispatch = useDispatch()

  return (
    <div>
      <button onClick={() => dispatch(decrement())}>-</button>
      the count is {count}
      <button onClick={() => dispatch(increment())}>+</button>
      <button onClick={() => dispatch(multiply())}>multiply count by 2</button>
    </div>
  )
}