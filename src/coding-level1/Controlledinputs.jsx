import React, { useState } from 'react'

const Controlledinputs = () => {
    const[state,setState]=useState("")
    const[submitvalue,setSubmitvalue]=useState("")
    const handle=(e)=>{
        e.preventDefault();  
        // alert(`hello ${state}`)
        setSubmitvalue(state)
    }
  return (
    <div>
        <form onSubmit={handle}>
        <h1>controlledinputs</h1>
        <h4>name:{submitvalue}</h4>
        <input type="text" value={state} onChange={(e)=>setState(e.target.value)}/>
        <button type='submit'>submit</button>
        </form>
    </div>
  )
}

export default Controlledinputs