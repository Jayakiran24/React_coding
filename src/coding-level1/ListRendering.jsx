import React from "react";

const items = ["Apple", "Banana", "Mango"];
const ListRendering = () => {
  return (
    <div>
      <h1>ListRendering </h1>  
        <ul>
          {items.map((e)=>(
            <li key={e}>{e}</li>
          ))}
        </ul>
                                  
    </div>
  );
};

export default ListRendering;
