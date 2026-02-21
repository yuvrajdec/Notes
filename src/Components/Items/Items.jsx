import React, { use, useState } from 'react'
import { RiDeleteBin6Line } from "react-icons/ri";
import { TbUserEdit } from "react-icons/tb";
import { useTodo } from '../../Context';
import { MdOutlineDoneOutline } from "react-icons/md";



const Items = ({ todo }) => {

  const [isTodoEditable, setIsTodoEditable] = useState(false)
  const [todoMsg,setTodoMsg] = useState(todo.todo || "")
  const { updateTodo, deleteTodo, toggleDone} = useTodo()

  const editTodo = () => {
    if (todoMsg.trim() === "") {
      deleteTodo(todo.id);
    } else {
      updateTodo(todo.id, {...todo, todo: todoMsg})
    }
    
    setIsTodoEditable(false)
  }

  const toggleCheck = () => {
    toggleDone(todo.id)
  }

  return (
    <div className={`min-h-[50px] w-full box-border border
     rounded p-2 text-white font-poppins font-light flex items-start justify-between transition duration-100 ease-in-out hover:bg-white/10 ${todo.completed ? "border-green-400" : "border-yellow-400"}`}>

      <div className='flex items-start gap-2 w-full text-white text-xl'>
        <input type="checkbox"
        className='cursor-pointer rounded-2xl h-5 w-5 rounded-0'
        checked={todo.completed}
        onChange={toggleCheck}
        />
        
        <textarea
        className={`w-full focus:outline-none resize-none overflow-hidden ${isTodoEditable ? "border-black/10 px-2" : "border-transparent"} ${todo.completed ? "line-through" : ""}`}
        style={{height: "auto"}}
        value={todoMsg}
        onChange={(e) => {
          setTodoMsg(e.target.value);
          e.target.style.height = "auto";
          e.target.style.height = e.target.scrollHeight + "px";
        }
      }
        readOnly={!isTodoEditable}
         />
      </div>
      
      <div className=' flex justify-end items-center gap-2.5'>

      <button onClick={() => {
        if (todo.completed) return;

        if (isTodoEditable) {
          editTodo();
        } else setIsTodoEditable((prev) => !prev);
      }}
      disabled={todo.completed}
      >
      
      {isTodoEditable ? <MdOutlineDoneOutline className='text-white text-2xl transition duration-200 ease-in-out  hover:text-emerald-300' /> : <TbUserEdit className='text-white text-2xl transition duration-200 ease-in-out  hover:text-emerald-300' /> }

      </button>

      <button className=''
      onClick={() => {
        deleteTodo(todo.id)
      }}
      >
      <RiDeleteBin6Line className='text-white text-2xl transition duration-200 ease-in-out  hover:text-red-400' />
      </button>
      
      </div>

    </div>
  )
}

export default Items