// import { useEffect, useRef } from "react"
// import React from 'react'

// function UseRefExample() {
//     const inputRef1 = useRef(null)
//     const inputRef2 = useRef(null)

//     // useEffect(()=>{
//     //     inputRef.current.focus()

//     // },[])
//     useEffect(() => {
//         setTimeout(() => {
//             inputRef1.current.focus()
//         }, 1000)

//         setTimeout(() => {
//             inputRef2.current.focus()
//         }, 2000)

//     }, [])

//     return (
//         <div>
//             <input type='text' ref={inputRef1} />
//             <input type='text' ref={inputRef2} />

//         </div>
//     )
// }

// export default UseRefExample

//same in class component

import React, { Component } from 'react'

export class UseRefExample extends Component {
    constructor(props) {
      super(props)
    
      this.inputRef1=React.createRef();
      this.inputRef2=React.createRef()
    }
    componentDidMount(){
        setTimeout(()=>{
            this.inputRef1.current.focus();
        },2000)

        setTimeout(()=>{
            this.inputRef2.current.focus();
        },1000)
    }
    render() {
        return (
            <div>
                <input type='text' ref={this.inputRef1} />
                <input type='text' ref={this.inputRef2} />

            </div>
        )
    }
}

export default UseRefExample