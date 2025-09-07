import React, { useEffect, useState } from "react";

const Stopwatch = () => {
  const [time, setTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    if (isRunning) {
      let timer = setInterval(() => {
        setTime((e)=>e+1)
      }, 1000);
      return ()=>clearInterval(timer);
    }
  }, [isRunning]);

  const format=()=>{
    const minutes=Math.floor(time/60)
    const sec=time%60
    
    return `${String(minutes).padStart(2,"0")} :${String(sec).padStart(2,"0")}`
  }


  return (
    <div>
      <h1>Stopwatch</h1>
      <h4>{format()}</h4>
      <button onClick={() => setIsRunning(true)}>Start</button>
      <button onClick={() => setIsRunning(false)}>Stop</button>
      <button
        onClick={() => {
          setIsRunning(false);
          setTime(0);
        }}
      >
        Reset
      </button>
    </div>
  );
};

export default Stopwatch;
