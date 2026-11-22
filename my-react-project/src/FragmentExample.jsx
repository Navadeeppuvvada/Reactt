
import { useState } from "react";
import React from "react";  

function FragmentExample() {
    const [state, setState] = useState(0);

    return (
        < >
            Counter Value: {state}
            <button onClick={function increment() {
                setState(state + 1);
            }}>
                Increment
            </button>
            <br></br>
            <button onClick={function decrement() {
                setState(state - 1);
            }}>
                Decrement
            </button>
            <br></br>
             <button onClick={function decrement() {
                setState(0);
            }}>
                Reset
            </button>
        </ >
    );
}

export default FragmentExample;
