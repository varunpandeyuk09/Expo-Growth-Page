import { useState } from 'react'
import '../App.css'

export default function Home() {
  const [count, setCount] = useState(0)

  return (
    <div id="home-default" className="home-default-main">
      <h1 className="home-default-title">Vite + React</h1>
      <div className="home-default-card card">
        <button className="home-default-btn" onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p className="home-default-text">
          Edit <code className="home-default-code">src/App.tsx</code> and save to test HMR
        </p>
      </div>
    </div>
  )
}
