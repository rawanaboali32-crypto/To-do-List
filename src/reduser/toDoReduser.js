import { v4 as uuidv4 } from 'uuid';
export default function Reduser (currentTodos,action){
    switch (action.type){
        case"add":{
const newtoDo ={
   id: uuidv4(),
   title:action.payload.newTitle,
  details:"",
   iscompleted: false
}
const updatesToDO =[...currentTodos, newtoDo]
localStorage.setItem("todos" ,JSON.stringify(updatesToDO))
    
return updatesToDO;

        }
       case "delete":{
         const updatetodos =currentTodos.filter((t)=>{
      return t.id != action.payload.id;
    })

    localStorage.setItem("todos" ,JSON.stringify(updatetodos))
    
    return updatetodos
       }
case "update": {
  const updatedTodos = currentTodos.map((t) =>
    t.id === action.payload.id
      ? { ...t, title: action.payload.title, details: action.payload.details }
      : t
  );
  localStorage.setItem("todos", JSON.stringify(updatedTodos));
  return updatedTodos;
}

        case "get":{
        
            const storagetodos= JSON.parse(localStorage.getItem("todos")) ?? [ ];
           return storagetodos;
       }
        case "toogleCompleted":{
        const updatetodo =currentTodos.map ((t)=>{
        if (t.id == action.payload.id){
            const updatedtodos ={
                ...t,iscompleted: ! t.iscompleted
            }
            return updatedtodos
          
        }
          return t ;
      });
      
      localStorage.setItem("todos" ,JSON.stringify(updatetodo));
    return updatetodo

       }
        default:{
            throw Error("unknown action " + action.type)
        }
    }
return []
}