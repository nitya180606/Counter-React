import React, { useState } from 'react'
import './Counter.css'
const Counter = () => {
    const [count, setCount] = useState(0);
  return (
      <div class="cont">
          <h3 id="head">Counter</h3>
          <div className="count">
              <h3>You have clicked { count} times</h3>
              <button className="btn" onClick={() => { setCount(count + 1) }}>Click me</button>
              <button onClick={() => {
                  setCount(0)
              }} id="end" className="btn">Finish Count</button>
          </div>
    </div>
  )
}

export default Counter
