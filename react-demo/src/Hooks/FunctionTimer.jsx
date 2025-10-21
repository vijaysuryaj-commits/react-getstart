import { useEffect, useRef, useState } from "react"
import React from 'react'

function FunctionTimer() {
    const [timer, setTimer] = useState(0);
    const intervalRef = useRef()
    useEffect(() => {
        intervalRef.current = setInterval(() => {
            setTimer(prevState => prevState + 1)
        }, 1000)
        return () =>{
            clearInterval(intervalRef)
        }
    }, [])
    return (
        <div>
            <h2>Timer : {timer}</h2>
            {/* <button onClick={clearInterval(interval)}>stop timer</button>       error interval is not defined */}
            <button onClick={clearInterval(intervalRef.current)}>stop timer</button>       

        </div>
    )
}

export default FunctionTimer