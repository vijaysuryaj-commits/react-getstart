
import { useEffect } from "react"

function UseDocumentTitle(counter) {
  useEffect(()=>{
          document.title=`counter ${counter}`
          console.log("Rendered")
      },[counter])
}

export default UseDocumentTitle