import { useRef } from "react";

export function UncontrolledComponent() {
   
    const emailRef=useRef(null);

    const handleSubmit = (e) => {
       
        console.log(emailRef.current.value);
    };

    return(
        <>
        <input type="email" ref={emailRef} placeholder="Enter your email" />
        <button onClick={()=>{handleSubmit(emailRef.current.value)}}>Submit</button>
        </>
    )
} 