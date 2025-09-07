import React, { useState } from 'react'

function Count() {

  const [count , setCount] = useState(0);


  const Increment = () => {
    setCount(count + 1);
  }

  const Reset = () => {
    setCount(0);
  }

  const Decrement = () => {
    setCount(count - 1);
  }


  return (
    <div>
      <p>{count}</p>
      <button onClick={Increment}>Increment</button>
      <button onClick={Reset}>Reset</button>
      <button onClick={Decrement}>Decrement</button>
    </div>
  )
}

export default Count
