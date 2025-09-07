import React, { useEffect, useState } from "react";

const UseffectTimer = () => {
  const [time, setTime] = useState(new Date().toLocaleTimeString());
  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date().toLocaleTimeString());
    }, 1000);
    return () => clearInterval(timer);
  }, []);
  return (
    <div>
      <h1>UseffectTimer</h1>
      <h4>time:{time}</h4>
    </div>
  );
};

export default UseffectTimer;
