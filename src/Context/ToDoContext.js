import { createContext,useContext } from "react";

export const ToDoContext = createContext({
    todos: [
        {
            id:1,
            todo: "test msg",
            completed: false,
        }
    ],
    addTodo: (todo) => {},
    updateTodo: (id,todo) => {},
    deleteTodo: (id) => {},
    toggleDone: (id) => {}
})

export const useTodo = () => {
    return useContext(ToDoContext)
}

export const ToDoProvider = ToDoContext.Provider
 