import React, { useState } from "react";

const Crendering = () => {
  const [role, setRole] = useState("user");
  return (
    <div>
      <select value={role} onChange={(e) => setRole(e.target.value)}>
        <option value="admin">ADMIN</option>
        <option value="user">USER</option>
      </select>

      {role ==="admin" ? <h2>welcome admin</h2> : <h2>welcome user</h2>}
    </div>
  );
};

export default Crendering;
