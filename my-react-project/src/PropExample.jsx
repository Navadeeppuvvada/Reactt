// import React from 'react';

// function PropExample(props){
//     return(
//         <>
//         <h2> {props.name}</h2>
//         <h2> {props.pin}</h2>
//         <h2> {props.mobile}</h2>
//         </>
//     )
// }
// export default PropExample;
import React from 'react';

function PropExample({name,pin,mobile}){
    return(
        <>
        <h2> This properties were passed by using props </h2>
        <h2> {name}</h2>
        <h2> {pin}</h2>
        <h2> {mobile}</h2>
        </>
    )
}
export default PropExample;






