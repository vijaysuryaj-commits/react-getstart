// import React, { useState, useEffect } from 'react'

// function MouseEventHooks() {
//     const [x,setX]=useState(0);
//     const [y,setY]=useState(0);

//     const logMousePos=(e)=>{
//         console.log("Mouse Event");
//         setX(e.clientX)
//         setY(e.clientY)
//     }

//     useEffect(()=>{
//         console.log("useEffect called");
//         window.addEventListener("mousemove",logMousePos);
//     },[])

//     return (             
//         <div>
//             <h1>Mouse co-ordinates x:{x} y:{y}</h1>
//         </div>
//     )
// }

// export default MouseEventHooks

// import React, { useState, useEffect } from 'react'

// function MouseEventHooks() {
//     const [x,setX]=useState(0);
//     const [y,setY]=useState(0);

//     const logMousePos=(e)=>{
//         console.log("Mouse Event");
//         setX(e.clientX)
//         setY(e.clientY)
//     }

//     useEffect(()=>{
//         console.log("useEffect called");
//         window.addEventListener("mousemove",logMousePos);
//         return ()=>{         //this will be the clean up function similar to unmounting in class component
//          console.log("Unmounting component")   
//          window.removeEventListener("mousemove",logMousePos)
//         }
//     },[])

//     return (
//         <div>
//             <h1>Mouse co-ordinates x:{x} y:{y}</h1>
//         </div>
//     )
// }

// export default MouseEventHooks

//same in class example
import React, { Component } from 'react'

export class MouseEventHooks extends Component {
    state = {
        x: 0,
        y: 0
    }
    logMousePos = (e) => {
        console.log("Mouse Event");
        this.setState({
            x: e.clientX,
            y: e.clientY
        })
    }
    componentDidMount() {
        window.addEventListener("mousemove", this.logMousePos);
    }
    componentWillUnmount() {
        window.removeEventListener("mousemove", this.logMousePos)
    }
    render() {
        return (
            <div>
                <h1>Mouse co-ordinates x:{this.state.x} y:{this.state.y}</h1>
            </div>
        )
    }
}

export default MouseEventHooks