// import React,{useState,useEffect} from 'react'
// import axios from 'axios'

// function DataFetching() {
//     const [posts,setPosts]=useState([]);

//     useEffect(()=>{
//         axios.get("https://jsonplaceholder.typicode.com/posts")
//         .then(res => {
//             console.log(res)
//             setPosts(res.data)
//         })
//         .catch( err => console.error(err));
//     },[])
//   return (
//     <div>
//         <ul>
//             {
//                 posts.map((post)=>{
//                     return <li key={post.id}>{post.title}</li>
//                 })
//             }
//         </ul>
//     </div>
//   )
// }

// export default DataFetching

//this code fetches on each key type it's not optimal so add a button, fetch data only when button is clicked
// 
// import React,{useState,useEffect} from 'react'
// import axios from 'axios'

// function DataFetching() {
//     const [id,setId]=useState(1);
//     const [post,setPost]=useState({});

//     useEffect(()=>{
//         axios.get(`https://jsonplaceholder.typicode.com/posts/${id}`)
//         .then(res => {
//             console.log(res)
//             setPost(res.data)
//         })
//         .catch( err => console.error(err));
//     },[id])
//   return (
//     <div>
//         <input type='text' value={id} onChange={e=>setId(e.target.value)} />
//         <div>{post.title}</div>
//         {/* <ul>
//             {
//                 posts.map((post)=>{
//                     return <li key={post.id}>{post.title}</li>
//                 })
//             }
//         </ul> */}
//     </div>
//   )
// }

// export default DataFetching


import React, { useState, useEffect } from 'react'
import axios from 'axios'

function DataFetching() {
    const [id, setId] = useState(1);
    const [post, setPost] = useState({});
    const [getPostId, setGetPostId] = useState(1);
    useEffect(() => {
        axios.get(`https://jsonplaceholder.typicode.com/posts/${getPostId}`)
            .then(res => {
                console.log(res)
                setPost(res.data)
            })
            .catch(err => console.error(err));
    }, [getPostId])

    const handleClick= ()=>{
        setGetPostId(id)
    }
    return (
        <div>
            <input type='text' value={id} onChange={e => setId(e.target.value)} />
            <button type='button'onClick={handleClick}>Fetch post</button>
            <div>{post.title}</div>
            {/* <ul>
            {
                posts.map((post)=>{
                    return <li key={post.id}>{post.title}</li>
                })
            }
        </ul> */}
        </div>
    )
}

export default DataFetching