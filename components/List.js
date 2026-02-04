"use client";
import { useState } from "react";

export default function List() {
  const [show, setShow] = useState(false); //Control list visibility

  const items = ["Apple", "Banana", "Orange"];

  return (
    <div>
      <button onClick={() => setShow(!show)}>
        {show ? "Hide list" : "Show list"}
      </button>

      {show && (
        <ul>
          {items.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      )}
    </div>
  );
}
