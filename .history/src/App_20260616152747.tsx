import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {

const [userName , setuserName]=useState({firstName:"ahmed",lastName:"mohamed"})
  return (
    <>
      <button type='button' onClick={()=>setuserName({firstName:"ali" , lastName:"tamer"})}></button>
    <h1>{userName.firstName}</h1>
    <h1>{userName.lastName}</h1>
    </>
  )
}

export default App
