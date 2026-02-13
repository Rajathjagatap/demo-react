import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const [name , setName] = useState('');

  return (
    <div>
      <p>hello world</p>
      <p>{ count }</p>
      <p> My Name is { name } </p>
      <input onChange={e=>setName(e.target.value)}/>
    </div>
  )
}

export default App
