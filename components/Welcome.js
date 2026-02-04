"use client";
import { useState } from "react";

export default function Welcome({ name }) {
  const [show, setShow] = useState(true); //Control message visibility

  return (
    <div>
      <button onClick={() => setShow(!show)}>
        Toggle Welcome
      </button>

      {show && <p>Welcome, {name}!</p>}
    </div>
  );
}
