//example of useEffect replacing componentDidMount, componentDidUpdate, componentWillUnmount

// import React, { Component } from 'react'

// class EffectExample extends Component {
//     constructor(props) {
//       super(props)

//       this.state = {
//          count:0
//       }
//     }
//     componentDidMount(){
//         document.title=`You clicked ${this.state.count} times`
//     }
//     componentDidUpdate(prevProps,prevState){
//         document.title=`You clicked ${this.state.count} times`

//     }
//   render() {
//     return (
//       <div>
//         <h1>You clicked {this.state.count } times</h1>
//         <button onClick={()=> this.setState({
//             count:this.state.count+1
//         })}>Increment</button>
//       </div>
//     )
//   }
// }

// export default EffectExample

//replacing this code with functional component using useEffect

import React, { useState, useEffect } from 'react'

function EffectExample() {
    const [count, setCount] = useState(0);
    useEffect(() => {
        document.title = `You clicked ${count} times`
    }, [count])
    return (
        <div>
            <h1>You clicked {count} times</h1>
            <button onClick={() => setCount(count + 1)}>Increment</button>
        </div>
    )
}

export default EffectExample