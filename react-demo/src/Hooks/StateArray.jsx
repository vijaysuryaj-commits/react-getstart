import React, { useEffect, useState } from 'react'

function StateArray() {
    const [items, setItems] = useState([]);

    const addItem = () => {
        setItems([
            ...items,
            {
                id: items.length,
                value: Math.floor(Math.random() * 10) + 1
            }
        ])
        
    }
    useEffect(()=>{
        console.log(items)
    },[items])

    return (
        <div>
            <button onClick={addItem}>Add a number</button>
            <ul>
                {
                    items.map((item) => {
                        return <li key={item.id}>{item.value}</li>
                    })
                }
            </ul>
        </div>
    )
}

export default StateArray