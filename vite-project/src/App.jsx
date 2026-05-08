import React, { useState } from "react"

function counter (){
  const [count,setCount]

  return(
    <div>
      <h2>counter-{counter}</h2>

      <button onClick={()=>setCount(count+1)}>increment</button>
      <button onClick={()=>setCount(count-1)}>decrement</button>
      <button onClick={()=>setCount(0)}>Reset</button>
    </div>
  );
}



export default counter;
