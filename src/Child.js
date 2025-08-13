import React from "react";

function Child({ count, userName }) {
  return (
    <div style={{ border: "1px solid gray", padding: "10px" }}>
      <h2>Component Con</h2>
      <p>Xin chào: <strong>{userName}</strong></p>
      <p>Giá trị count hiện tại: <strong>{count}</strong></p>
    </div>
  );
}

export default Child;
