// import React, { useState } from 'react'
// import MouseEventHooks from './MouseEventHooks'

// function MouseContainer() {
//     const [display,setDisplay]= useState(true)
//   return (
//     <div>
//         <button onClick={()=>setDisplay(!display)}>Toggle display</button>
//         {display && <MouseEventHooks />}    {/* even though the component is unmounted when button is clicked the event listener is still active */}
//     </div>
//   )
// }

// export default MouseContainer

import React, { Component } from 'react'
import MouseEventHooks from './MouseEventHooks'
export class MouseContainer extends Component {
    state = {
        display: true
    }
    render() {
        return (
            <div>
                <button onClick={() => this.setState(
                    {
                        display: !this.state.display
                    })}>Toggle display</button>
                {this.state.display && <MouseEventHooks />}    {/* even though the component is unmounted when button is clicked the event listener is still active */}
            </div>
        )
    }
}

export default MouseContainer