import React, { useEffect, useRef } from 'react'

function Child(props) {
    const inputRef = useRef(null)
    const handleClick = () => {
        props.func(document.getElementById("name").value)
    }
    useEffect(() => {
        setTimeout(() => {
            inputRef.current.focus();
        }, 1000)
    },)

    return (
        <div>
            <input ref={inputRef} id="name" placeholder='Enter your name'></input>
            <button onClick={handleClick}>Click me</button>
        </div>
    )
}

export default Child