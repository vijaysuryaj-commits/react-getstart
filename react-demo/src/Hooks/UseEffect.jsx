import React, { useState, useEffect } from "react";

const Counter = () => {
    const [counter, setCounter] = useState(0);
    const [name, setName] = useState('');
    const handleClick = () => {
        setCounter(counter + 1)
    }

    const handleChange = (e) => {
        setName(e.target.value)
    }
    // useEffect(()=>{ //no dependency runs after every render
    //     console.log("Counter : "+ counter)
    // })


    // useEffect(()=>{     //runs only once after initial render and never runs again
    //     console.log("Counter : "+ counter)
    // },[])

    // useEffect(() => {     //runs when the variable's value in the dependency array changes
    //     console.log("Counter : " + counter)
    // }, [counter])

    useEffect(()=>{     //return function -> clean up runs before useEffect runs again or when component unmounts
        console.log("Counter:" + counter);

        return () =>{
            console.log("Clean up");
        }
    },[counter]);

    return (
        <>
            <input onChange={handleChange}></input>
            <h1>{name}  Counter value : {counter}</h1>
            <button onClick={handleClick}>Increase</button>

        </>
    )
};

export default Counter;