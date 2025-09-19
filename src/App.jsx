
import { useState } from 'react'
import './App.css'

function App() {
  const [color,setColor]=useState("yellow")

  return (
    <>
      <div className='page' style={{backgroundColor:color}}>


        <div className='btn' >
          <button style={{backgroundColor:"Chartreuse"}} onClick={()=>setColor("Chartreuse")} >Chartreuse</button>

          <button style={{backgroundColor:"red"}} onClick={()=>setColor("red")} >red</button>


          <button style={{backgroundColor:"olive"}} onClick={()=>setColor("olive")} >olive</button>

          <button style={{backgroundColor:"orange"}} onClick={()=>setColor("orange")} >orange</button>

          <button style={{backgroundColor:"white",color:"black"}} onClick={()=>setColor("white")} >white</button>

          <button style={{backgroundColor:"CadetBlue"}} onClick={()=>setColor("CadetBlue")} >CadetBlue</button>

          <button style={{backgroundColor:"silver"}} onClick={()=>setColor("silver")} >silver</button>

          <button style={{backgroundColor:"Brown"}} onClick={()=>setColor("Brown")} >Brown</button>

          <button style={{backgroundColor:"Bisque"}} onClick={()=>setColor("Bisque")} >Bisque</button>

          <button style={{backgroundColor:"AliceBlue",color:"black"}} onClick={()=>setColor("AliceBlue")} >AliceBlue</button>

        </div>

        
       </div>
    </>
  )
}

export default App
