import { useState } from "react";

function Count() {
    const [count, setcount] = useState(0);

    return (
        <>
            <h1>count {count}</h1>
            < button onClick={() => setcount(count + 1)}>
                +
            </button>


            <button onClick={() => setcount(0)}>
                reset
            </button>
        </>
    );

}
export default Count;