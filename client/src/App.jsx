import { Login } from './components/Login.jsx'
import { Home } from './components/Home.jsx'
import { useState } from 'react'
import './App.css'
function App() {
  const [username,setUsername]= useState("")

  return username ?(
    <Home username={username}/>
  ):(
    <Login onSubmit={setUsername} />
  )
}

export default App
