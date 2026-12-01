
import { ChildComponent } from './PassDataParentToChild';

export function ShowDataOnHtmlPage() {

    const name = "Dharamraj";
    const age = 25;

    const userData = [
        {
            name: "Dharamraj",
            age: 25,
            email: "dharamraj@example.com"
        },
        {
            name: "Venkat",
            age: 20,
            email: "venkat@example.com"
        },
        {
            name: "Shyam",
            age: 18,
            email: "shyam@example.com"
        }
    ];

    return (
        <>
            <div>
                <h1>{name}</h1>
                <p>Age: {age}</p>
                <ChildComponent data={userData} />
            </div>


        </>

    )
}

// export default ShowDataOnHtmlPage;