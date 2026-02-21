import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Homepage from './pages/Homepage'


function App() {
  const [count, setCount] = useState(0)

  return (
    <div className = "section">
        Hello World!
      <Homepage/>

    </div>
  )
}

export default App
