
import React from "react";
import { RecoilRoot } from "recoil";
import Counter from "./Newfolder/Recoilcode";

function App() {
  return (
    <RecoilRoot>
      <div >
        <h1>Hi there! I'm Sandeep</h1>
        <Counter />
      </div>
    </RecoilRoot>
  );
}

export default App;
