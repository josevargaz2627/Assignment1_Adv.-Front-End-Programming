"use client";
import { useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0); //Counter state

  return (
    <div>
      <p>Counter: {count}</p>

      <button onClick={() => setCount(count + 1)}>+</button>
      <button onClick={() => setCount(count - 1)}>-</button>

      {count >= 5 && <p>You reached 5!</p>}
    </div>
  );
}
