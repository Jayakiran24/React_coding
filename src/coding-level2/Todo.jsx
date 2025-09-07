// // import React, { useState } from "react";

// import { useState } from "react";

// const Todo = () => {
//   const [text, setText] = useState("");          // input text
//   const [todos, setTodos] = useState([]);        // list of todos
//   const [editIndex, setEditIndex] = useState(null); // track which todo to update

//   // Add or Update todo
//   const handleSubmit = (e) => {
//     e.preventDefault();
//     if (!text.trim()) return; // avoid empty input

//     if (editIndex !== null) {
//       // update existing todo
//       const updatedTodos = [...todos];
//       updatedTodos[editIndex] = text;
//       setTodos(updatedTodos);
//       setEditIndex(null);
//     } else {
//       // add new todo
//       setTodos([...todos, text]);
//     }
//     setText(""); // clear input after submit
//   };

//   // Delete a todo
//   const handleRemove = (index) => {
//     setTodos(todos.filter((_, i) => i !== index));
//   };

//   // Edit a todo
//   const handleEdit = (index) => {
//     setText(todos[index]);   // put todo back in input
//     setEditIndex(index);     // mark which one is being edited
//   };

//   return (
//     <div>
//       <h1>Todo</h1>
//       <form onSubmit={handleSubmit}>
//         <input
//           type="text"
//           value={text}
//           onChange={(e) => setText(e.target.value)}
//           placeholder="Enter task..."
//         />
//         <button type="submit">{editIndex !== null ? "Update" : "Add"}</button>
//       </form>

//       <ul>
//         {todos.map((todo, index) => (
//           <li key={index}>
//             {todo}{" "}
//             <button onClick={() => handleEdit(index)}>Edit</button>
//             <button onClick={() => handleRemove(index)}>Remove</button>
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// };

// export default Todo;

import React, { useState } from "react";

const Todo = () => {
  const [state, setState] = useState("");
  const [todos, setTodos] = useState([]);
  const [edit, setedit] = useState(null);

  const handlesubmit = (e) => {
    e.preventDefault();
    if (!state.trim()) return;
    if (edit !== null) {
      const updatetodo = [...todos];
      updatetodo[edit] = state;
      setTodos(updatetodo);
      setedit(null);
    } else {
      setTodos([...todos, state]);
    }
    setState("");
  };

  const handleremove = (index) => {
    setTodos(todos.filter((_, i) => i !== index));
  };

  const handleedit = (index) => {
    setState(todos[index]);
    setedit(index);
  };
  return (
    <div>
      <form onSubmit={handlesubmit}>
        <input
          type="text"
          value={state}
          onChange={(e) => setState(e.target.value)}
        />
        <button type="submit">add</button>
      </form>
      <ul>
        {todos.map((item, index) => (
          <li key={index}>
            {item} <button onClick={() => handleedit(index)}>edit</button>
            <button onClick={() => handleremove(index)}>Remove</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Todo;
