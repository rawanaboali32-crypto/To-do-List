import { useReducer , createContext, useContext} from "react";
import toDoReduser from "../reduser/toDoReduser";
export  const TodoContext =createContext([]);
export  const DispatchContext =createContext(null);

const ToDoProvider =({children}) =>{
    const [todos ,dispatch] = useReducer(toDoReduser,[]);
    return (
        <TodoContext.Provider value={todos}>
        <DispatchContext.Provider value={dispatch}>
            {children}
            </DispatchContext.Provider>
        </TodoContext.Provider>
    )
};
export const useTodos =()=>{
    return useContext(TodoContext)
}
export const useTodoDispatch =()=>{
    return useContext(DispatchContext)
}
export default ToDoProvider;
// export const Todoscontext = createContext ([]);