import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router'

function TodolistPage() {

    const [list, setlist] = useState([])

    const [content, setcontent] = React.useState("")

    // const hdlSubmit = 

    useEffect(() => {
        getUser()


    }, [])


    async function getUser() {

        try {
            const res = await axios.get("https://drive-accessible-pictures-send.trycloudflare.com/todos/9")
            console.log(res.data)

            setlist(res.data)
        }
        catch (err) {
            //  console.log(err)
        }

    }


    async function getUseradd() {

        try {
            const res = await axios.post("https://drive-accessible-pictures-send.trycloudflare.com/todos/9",
                {
                    content: content
                }
            )
// console.log(res)
            // setlist(res.data)

            setlist((prev) => [...prev,res.data])
        }
        catch (err) {
        }
    }




  
        async function getUserdelete(todoId) {

        try {
            const res = await axios.delete(`https://drive-accessible-pictures-send.trycloudflare.com/todos/9/${todoId}`
              
            )
            setlist((prev) => prev.filter((obj) => obj.id !== todoId ) )
        }
        catch (err) {

        }
    }






    return (
        <div className="min-h-screen flex justify-center items-center p-4 bg-gray-400">
            <div className="bg-gray-600 p-6 rounded-md w-full max-w-md flex flex-col">

                <div className="text-3xl"><h1>My Todo</h1></div>
                <div>
                    <input type="text" className='border-2 bg-amber-100' onChange={(event) => setcontent(event.target.value)} />
                    <button className='bg-amber-200 border-2  'onClick={getUseradd} >add</button>

                    <button className='text-2xl ml-4 bg-green-300 border-2 ref rounded-2xl '>x</button>
                </div>

                {list.map((el) => (
                    <div className='w-5xl h-10'>

                        <p> <input type="checkbox" className='bg-amber-200' /> {el.content} 
                        
                        
                                           
                        
                        <button className='text-1xl w-40 ml-4 bg-green-300 border-2 ref rounded-2xl '  onClick={()=>getUserdelete(el.id)}  >deleted</button>  </p>

                    </div>
                ))}











            </div>
        </div>
    )
}

export default TodolistPage