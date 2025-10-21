import React, {useState} from 'react'


function StateEx() {
    const [name,setName]=useState({firstName:'',lastName:''})
  return (
    <form>
        <input onChange={e => setName({...name,firstName:e.target.value}) } value={name.firstName}></input>
        <input onChange={e => setName({...name,lastName:e.target.value}) } value={name.lastName}></input>
        <h2>your first name is :{name.firstName}</h2>
        <h2>your last name is :{name.lastName}</h2>
        <h2>{JSON.stringify(name)}</h2>
    </form>
  )
}

export default StateEx