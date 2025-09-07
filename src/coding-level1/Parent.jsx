import React from "react";
import Child from "./Child";

const Parent = () => {
  const dummy = [
    { id: 1, name: "Rash", age: 28, city: "Bangalore" },
    { id: 2, name: "Richi", age: 23, city: "Hyderbad" },
    { id: 3, name: "Gold", age: 25, city: "Kolhapur" },
    { id: 4, name: "shardha", age: 31, city: "mumbai" },
  ];
  return (
    <div>
      <h1>Parent</h1>
      {dummy.map((e) => (
        <Child key={e.id} name={e.name} age={e.age} city={e.city} />
      ))}
    </div>
  );
};

export default Parent;
