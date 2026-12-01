import  { useState } from "react";

export function ControllComponent() {

    const [name, setName] = useState("");

    return(

        <>
        <h2>Controlled Component</h2>
        <p>Name: {name} </p><br />
        <input type="text" placeholder="Enter your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
         />
        </>

    )
}