
import { useState } from "react";
import React from "react";  

function StateComponent() {
    const [state, setState] = useState(0);

    return (
        <div>
            Counter Value: {state}
             <br></br>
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
        </div>
    );
}

export default StateComponent;
