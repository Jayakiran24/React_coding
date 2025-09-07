import React, { useEffect, useState } from 'react'

const Debounce = () => {
    const [state,setState]=useState([])
    const[search,setSearch]=useState("")
    const datafetch=async()=>{
        const res=await fetch("https://dummyjson.com/users")
        const data= await res.json()
        console.log(data)
        setState(data.users)
    }
    useEffect(()=>{
        datafetch()
    },[])
    const filtering=state.filter((e)=>{
        return e.firstName.toLowerCase().includes(search.toLowerCase())
    })
  return (
    <div>
        <h1>Debounce using Fetch and Filter </h1>
        <input type="text" onChange={(e)=>setSearch(e.target.value) }/>
        <ul>
            <h1>with</h1>
            {filtering.map((e)=>(
                <li key={e.id}>
                    <li>{e.firstName} </li>
                </li>
            ))}
            <br /> <br />
            <h1>without</h1>
             {state.map((e)=>(
                <li key={e.id}>
                    <li>{e.firstName} </li>
                </li>
            ))}
        </ul>
    </div>
  )
}

export default Debounce