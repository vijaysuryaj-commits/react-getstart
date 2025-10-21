import { useState ,useEffect} from "react"
import React from 'react'
import UseDocumentTitle from "./UseDocumentTitle";

function DocTitleTwo() {
    const[counter,setCounter]=useState(0);
    // useEffect(()=>{
    //     document.title=`counter ${counter}`
    // },[counter])
    UseDocumentTitle(counter);  //custom hook passing state variable
  return (
    <div>
        <h1>Counter:{counter}</h1>
        <button onClick={()=>setCounter(counter+1)}>Increment</button>
    </div>
  )
}

export default DocTitleTwo