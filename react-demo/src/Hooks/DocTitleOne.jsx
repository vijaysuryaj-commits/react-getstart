import { useState } from "react"
import React from 'react'
import UseDocumentTitle from "./UseDocumentTitle";

function DocTitleOne() {
    const[counter,setCounter]=useState(0);
    // useEffect(()=>{
    //     document.title=`counter ${counter}`
    // },[counter])
    UseDocumentTitle(counter);

  return (
    <div>
        <h1>Counter:{counter}</h1>
        <button onClick={()=>setCounter(counter+1)}>Increment</button>
        
    </div>
  )
}

export default DocTitleOne