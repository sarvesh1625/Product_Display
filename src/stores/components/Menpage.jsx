import React from 'react'
import { menData } from '../data/men.js'
import { useParams } from 'react-router-dom'
import { useReducer } from 'react'

const initialState = 0

// Correct reducer function: accept (state, action)
const reducer = (state, action) => {
  switch (action) {
    case 'INCREMENT':
      return state + 1
    case 'DECREMENT':
      return state - 1
    case 'RESET':
      return initialState
    default:
      return state
  }
}

function Menpages() {
  const [count, dispatch] = useReducer(reducer, initialState)
  const { id } = useParams()

  const menproduct = menData.find(item => item.id === id.toString())

  return (
    <div>
      {menproduct ? (
        <div>
          <h3>{menproduct.brand}</h3>
          <img
            src={menproduct.image}
            alt={menproduct.model}
            style={{ maxWidth: '300px' }}
          />
        </div>
      ) : (
        <div>Product not found</div>
      )}

      <h2>{count}</h2>

      <button onClick={() => dispatch('INCREMENT')}>Increment</button>&nbsp;&nbsp;
      <button onClick={() => dispatch('DECREMENT')}>Decrement</button>&nbsp;&nbsp;
      <button onClick={() => dispatch('RESET')}>Reset</button>
    </div>
  )
}

export default Menpages
