
import React from "react";
import { useRecoilState, useRecoilValue } from "recoil";
import Counteratom from "./atomvalue";
function Counter() {
     
  return (
    <div style={{ marginTop: "20px" }}>
      <Count />
      <Button />
    </div>
  );
}

function Count() {
  const count = useRecoilValue(Counteratom); 
  return (
    <div style={{ fontSize: "24px", marginBottom: "10px" }}>
      Count: {count}
    </div>
  );
}

function Button() {
  const [count, setCount] = useRecoilState(Counteratom); 

  return (
    <div>
      <button onClick={() => setCount(prev => prev + 1)}>Increase count</button>
      <button onClick={() => setCount(prev => prev - 1)} style={{ marginLeft: "10px" }}>
        Decrease count
      </button>
    </div>
  );
}

export default Counter;
