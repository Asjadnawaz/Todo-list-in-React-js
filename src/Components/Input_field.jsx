import React, { useState } from 'react';
import Todo_list_items from './Todo_list_items.jsx';



const Input_field = () => {

    const [value, setValue] = useState('');
    const [data, setData] = useState([]);
    const [todoItem, settodoItem] = useState('');

    const AddTodo = () => {
        setData([...data, value]);
        setValue('');
    }

    const DeleteButton = (todo_item) => {
            console.log(todo_item);
            setData(data.filter(item => item !== todo_item));

    }

  return (
    <>
    <div className = 'flex flex-col justify-center items-center h-screen main-div'>
        <h1 className='font-bold text-4xl mb-8 text-black'>TODO LIST</h1>
        <div className="main-div bg-white h-auto w-150 rounded-lg shadow-[0_6px_20px_rgba(0,0,0,0.2)] flex flex-col pb-8 ">
            <div className='flex justify-between gap-3 mt-10 mx-10'>
            <input type="text" className='border border-gray-400 w-100 h-13 text-lg rounded-lg pl-3 font-semibold mb-7 '
                onChange={(e) => setValue(e.target.value)} value={value}
                maxLength={26}
                placeholder='Add Todo item here...'
            />
            <button className='bg-blue-700 hover:bg-gradient-to-r from-green-500 to-green-700 duration-200 cursor-pointer text-white font-semibold pt-1.5 pb-1.5 pl-6 pr-6 rounded-lg text-lg mb-7'
            onClick={AddTodo}>Add</button>
            </div>

            { data.map((elements, index) => {
                return <Todo_list_items todo_name = {elements} 
                DeleteButtonFunc = {DeleteButton}
                key = {index}
            />
            })
            }

        </div>
  
    </div>

    </>
  )
}

export default Input_field