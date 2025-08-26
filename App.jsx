import React, { useContext } from 'react'
import "./App.css"
import va from "./assets/wo.png"
import { FaMicrophone } from "react-icons/fa";
import { datacontext } from '../context/UserContext';
import speakimg from "./assets/voice.gif"
import aigif from "./assets/aiVoice.gif"


function App() {
    let {recognition,speaking,setSpeaking,prompt,response,setPrompt,setResponse}=useContext(datacontext)

  return (
        <div className='main'>
              <img src={va} alt="" id='travis'/>
              <span>I am Travis ,Your Virtual Assistant!</span>
              {!speaking?
      <button onClick={()=>{
        setPrompt("Listening...")
        setSpeaking(true)
        setResponse(false)
        recognition.start()
      }}> CLICK HERE <FaMicrophone /></button>
    :
    <div className='response'>
      {!response ?
       <img src={speakimg} alt="" id="speak" />
       :
      <img src={aigif} alt="" id="aigif" />}
      <p>{prompt}</p>
      </div>
      }

    </div>
  )
}

export default App
