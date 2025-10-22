import React, { useEffect, useState } from 'react'
import Child from './Child';
const Parent = () => {
    const [data, setData] = useState('')
    const parent = (name) => {
        setData(name);
    }
    
    return (
        <div>
            {data && <h1>Hello:{data}</h1>}
            <Child func={parent} />
        </div>
    )
}

export default Parent