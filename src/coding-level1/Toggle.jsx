import React, { useState } from "react";

const Toggle = () => {
  const [isVisible, setIsVisible] = useState(false);
  return (
    <div>
      <h1>Toggle</h1>
      <button onClick={() => setIsVisible(!isVisible)}>
        {isVisible ? "hide " : "show"} message
      </button>
      {isVisible && <h1>HEllo there!!!! </h1>}
    </div>
  );
};

export default Toggle;
