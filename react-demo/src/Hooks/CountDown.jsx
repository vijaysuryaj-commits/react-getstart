import React, { useState, useEffect } from "react";

const Timer = () => {
    const [CountDown, setCountDown] = useState(10);
    const [isRunning, setIsRunning] = useState(false);
    const setTimer = () => {
        
        let id = document.getElementById("timer");
        if(Number(id.value) <0 )
            alert("Enter valid timer")
        else{
        setCountDown(Number(id.value))
        setIsRunning(true);
        document.getElementById('btn').remove();
        }
    }

    useEffect(()=>{
        let timerId;
        if(isRunning &&CountDown>0){
            timerId = setInterval(()=>{
                setCountDown((prevCount)=> prevCount - 1);
            },1000)
        }
        document.getElementById("heading").textContent=`Time left : ${CountDown}`;

        return()=>{
            clearInterval(timerId);
        }

    },[CountDown,setCountDown]);

    return (
        <>
            <h1 id="heading">Enter timer seconds</h1>
            {CountDown == 0 && <p>Time's Up!</p>}
            <input id='timer' type='number' ></input>
            <button onClick={setTimer} id="btn">Set Timer</button>
        </>
    )


}
export default Timer;