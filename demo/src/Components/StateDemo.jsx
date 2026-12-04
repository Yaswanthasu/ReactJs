import React from 'react';
import {useState,useEffect} from 'react';

function StateDemo(){
    const [count, setCount] = useState(0);
    const [videoCompliment, setVideoCompliment] = useState("");
    return(
        <>
            <h1>State Demo</h1>
            {/* <p>State is a built-in React object that is used to contain data or information about the component. State in a component can change over time, and whenever it changes, the component re-renders.</p> */}
            <h5>Count : {count}</h5>
            {
                count > 10 &&
                <p>Count is greater than 10</p>
            }
            {
                count<0 &&
                <p> OOHHHH!!!! u r in negative!!!</p>
            }
            <form action="">
                <label htmlFor="video-compliment">Video Compliment:</label>
                <input type = "text" name="video-compliment" value={videoCompliment}
                onChange={(e)=>setVideoCompliment(e.target.value)}/>
            </form>
            <button onClick = {()=> setCount(count+1)}>
                click Me to increase Count!
            </button>
            <button onClick = {() => setCount(count-1)}>
                Click me To decrease Count!
            </button>
            <button onClick = {()=> setCount(0)}>
                Reset!
            </button>
        </>
    )
}
export default StateDemo;