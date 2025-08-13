import React, { useState } from "react";
import Child from "./Child";

function App() {
  const [count, setCount] = useState(0);
  const [userName, setUserName] = useState("Tung Lam");

  return (
    <div style={{ padding: "20px" }}>
      <h1>Component Cha</h1>
 
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Tăng</button>
      <button onClick={() => setCount(count - 1)}>Giảm</button>

      <br /><br />

      <input
        type="text"
        value={userName}
        onChange={(e) => setUserName(e.target.value)}
        placeholder="Nhập tên"
      />

      <hr />
  
      <Child count={count} userName={userName} />
    </div>
  );
}

export default App;
