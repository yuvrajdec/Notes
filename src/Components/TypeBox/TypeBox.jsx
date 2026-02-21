import React, { useState } from 'react'
import { IoAdd } from "react-icons/io5";
import { useTodo } from '../../Context';

const TypeBox = () => {

  const [todo, setTodo] = useState("")
  const {addTodo} = useTodo();

  const add = (e) => {
    e.preventDefault()

    if (!todo) return;

    addTodo({todo, completed: false })
    setTodo("")
  }

  return (
    <div className='h-auto flex justify-center items-center'>
      <form 
      onSubmit={add}
      className='flex'>
        <input
        className='h-15 w-60 bg-white box-border border-r-0 text-2xl text-center focus:outline-none rounded-l-full'
        value={todo}
        onChange={(e) => setTodo(e.target.value)}
        autoFocus
        name=""
        id=""
        placeholder='type anything' />

        <button 
        type='submit'
        className='h-15 w-15 bg-gray-200 box-border border-l-0 rounded-r-full font-light text-2xl transition duration-200 ease-in-out hover:text-pink-500 hover:bg-gray-300 active:text-4xl flex justify-center items-center'>
          <IoAdd />

        </button>
        </form>
    </div>
  )
}

export default TypeBox