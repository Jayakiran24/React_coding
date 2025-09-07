import React, { useRef, useState } from "react";

const Uncontrolled = () => {
  const fill = useRef();
  const[name,setName]=useState("")
  const handle=(e)=>{
    e.preventDefault();
    // alert(`Hello ${fill.current.value}`)     
    setName(`${fill.current.value}`)
  }

  return (
    <div>
      <form onSubmit={handle}>
        <h1>uncontroled</h1> 
        <p>name:{name}</p>
        <input type="text" ref={fill} />
        <button type="submit"> submit</button>
      </form>
    </div>
  );
};

export default Uncontrolled;
