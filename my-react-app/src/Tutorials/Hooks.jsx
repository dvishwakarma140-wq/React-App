
import { useState, useEffect } from "react";

//useEffect is used to synchronize a component with external systems, such as:
// Calling APIs.
// Setting up subscriptions.
// Managing browser event listeners.
// Connecting to external services.
export function UseEffectHook() {

    const [users,setUsers] = useState([]);

    useEffect(()=>{
        fetch("https://jsonplaceholder.typicode.com/users")
        .then((response)=>response.json())
        .then((data)=>setUsers(data))

    },[])

    return(
        <>
        {users.map((user) =>(
            <div key={user.id}>
                <h3>{user.name}</h3>
                <p>{user.email}</p>
            </div>
        ))}
        </>
    )
}