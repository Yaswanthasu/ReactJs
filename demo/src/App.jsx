import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import MemberCard from './Components/MemberCard'
import {team} from 'A:/ReactJs/demo/src/data/data.js'
import StateDemo from './Components/StateDemo'
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div className="hero">
          <img src={heroImg} className="base" width="170" height="179" alt="" />
          <img src={reactLogo} className="framework" alt="React logo" />
          <img src={viteLogo} className="vite" alt="Vite logo" />
        </div>
      {
        team.map(member => { 
          return <MemberCard name = {member.name} rollNo={member.rollNo} department={member.department}/>
        })
      }
      <br />
      <StateDemo />
    </>
  )
}

export default App
