import React from "react";

const Child = ({name,age,city}) => {
  return (
    <div>
      <h1>Child</h1>
      <h3>name:{name}</h3>
      <h3>age:{age}</h3>
      <h3>city:{city}</h3>
    </div>
  );
};

export default Child;
