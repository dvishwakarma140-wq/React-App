import { useState } from "react";

export function StateComponent() {

const [count, setCount] = useState(0);
    return(

        <>
        <p>Count : {count}</p>
        <button onClick={()=> setCount(count +1)}style={{ width: "100px" }}>Increment</button>  
        <button onClick={()=> setCount(count -1)} style={{ width: "100px", margin: "5px" }}>Decrement</button>
        <button onClick={()=> setCount(0)} style={{ width: "100px", margin: "5px" }}>Reset</button>
        
        </>
    )
}