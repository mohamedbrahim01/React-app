import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
const[Input , setInput] = useState("kareem")
const [userName , setuserName]=useState({firstName:"ahmed",lastName:"mohamed"})
console.log(Input);
  return (
    <>
      <input type="text" placeholder='enteryourName' onChange={(e)=> setInput(e.target.value)}  />
      <button type='button' onClick={()=>setuserName(
        prev => {return {...prev, lastName:"tamer"}})}>CahngeLastname</button>
    <h1>{userName.firstName}</h1>
    <h1>{userName.lastName}</h1>
    </>
  )
}

export default App
