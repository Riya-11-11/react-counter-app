import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  let [counter, setCounter] = useState(0)
  let [message, setMessage] = useState("")

  const handleincreaseVal = () => {
    if (counter>=20) {
      setMessage("Maximum value reached");
      return;
    }
    setCounter(counter + 1);
    setMessage("");
  }

  const handledecreaseVal = () => {
    if (counter<=0) {
      setMessage("Minimum value reached");
      return;
    }
    setCounter(counter - 1);
    setMessage("");
  }


  return (
      <div className="container">
           <h1>COUNTER BY REACT</h1>

       <h3  className="counter" >COUNTER VALUE: {counter} </h3>

      <div className="btns">
         <button className="btn increase" onClick = {handleincreaseVal}>
         ➕ Increase {counter} 
       </button>

       <br />
       <br />

       <button  className="btn decrease" onClick = {handledecreaseVal}>
        ➖ Decrease {counter} 
      </button>
      </div>
      
       
       <p className="message">{message}</p>
      </div>
 
  )
}

export default App
