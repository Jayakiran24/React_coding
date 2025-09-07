import React, { useState } from "react";

const CharCount = () => {
  const [charinput, setCharinput] = useState("");
  return (
    <div>
      <h1>CharCount:{charinput.length}</h1>

      <input
        type="text"
        value={charinput}
        onChange={(e) => setCharinput(e.target.value)}
      />
    </div>
  );
};

export default CharCount;
