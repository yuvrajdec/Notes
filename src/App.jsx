import { useEffect, useState } from "react"
import Items from "./Components/Items/Items"
import TypeBox from "./Components/TypeBox/TypeBox"
import { ToDoProvider } from "./Context";


function App() {

  const [todos, setTodos] = useState([]);

  const addTodo = (todo) => {
      setTodos((prev) => [{id: Date.now(), ...todo},...prev])
  }

  const updateTodo = (id, todo) => {
    setTodos((prev) => prev.map((prevTodo) => (prevTodo.id === id ? todo : prevTodo )))
  }

  const deleteTodo = (id) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id))
  }

  const toggleDone = (id) => {
    setTodos((prev) => prev.map((prevTodo) => prevTodo.id === id ? {...prevTodo, completed: !prevTodo.completed} : prevTodo))
  }

  useEffect(() => {
    const todos = JSON.parse(localStorage.getItem("todos"));

    if (todos && todos.length > 0) {
      setTodos(todos);
    }
  }, [])

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos))
  },[todos])

  return (
    <ToDoProvider value={{todos, addTodo, updateTodo, deleteTodo, toggleDone}}>
      <div className='min-h-screen max-h-fit w-full text-gray-900 bg-[#28282a] flex flex-col gap-10'>

      {/* type bar */}
      <div className="h-1/5 flex flex-col gap-8 justify-center items-center">
      <div className="text-7xl text-white pt-3">
        <span className="font-cormorant">
          Notes_
        </span>
      </div>
        <TypeBox/>
      </div>

      <div className="flex flex-col w-full max-w-xl mx-auto gap-2.5 px-4">
        {todos.length === 0 ? (
          <> 
          <div className="h-25 w-full flex flex-col
          gap-5 justify-center items-center">
            <div class="loader"></div>
          </div>
          <div>
            <div className="flex flex-col
          gap-1 justify-center items-center">
              <span className="text-white text-2xl font-cormorant">Have any PLANS for TODAY?
              </span>
              <span className="text-white text-2xl font-cormorant">then write them down...</span>
            </div>
            
          </div>
          </>
         
          
          
        ) : (todos.map((todo) => (
          <div key={todo.id}
          className=""
          >
            <Items todo={todo} />
          </div>)
        
        ))}

      </div>
    </div>
    </ToDoProvider>
    
  )
}

export default App



