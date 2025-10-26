import React from 'react'
import { ImBin } from "react-icons/im";

const Todo_list_items = ({todo_name, DeleteButtonFunc}) => {

    


  return (
    <>
        <div className='flex bg-[rgb(0,115,255)] border border-[#00ffe5] mx-10 p-3 rounded-lg mt-3 justify-between items-center '>
            <div>
                <h1 className='text-lg font-semibold text-white '>
                    {todo_name}
                </h1>
            </div>
            <button className='bg-red-600 pt-2 pb-2 pl-2 pr-2 text-lg text-white rounded-lg
             hover:bg-red-700 cursor-pointer'
             onClick = {() => DeleteButtonFunc(todo_name)}><ImBin /></button>
        </div>
    </>
  )
}

export default Todo_list_items