import logo from './logo.svg';
import './App.css';
import ToDoList from './components/ToDoList';

import {createTheme ,ThemeProvider} from "@mui/material/styles";
// import { TodoContext} from './contexts/TodoContext';

import ToDoProvider from "./contexts/TodoContext"
import { ToeastContext} from './contexts/ToeastContext';
import { v4 as uuidv4 } from 'uuid';
import { useState } from 'react';
import MySnakBar from './components/MySnakBar';






const theme = createTheme({
typography: {
  fontFamily: ["a"],
},

  palette :{
    primary :{
      main : "#004d40"
    }
  }
});


const todo =[
    {id:uuidv4() ,title :"قراءة كتاب" , details:"kkk" ,iscompleted: false},
     {id:uuidv4() ,title :"قراءة كتاب" , details:"jjj" ,iscompleted: false},
      {id:uuidv4() ,title :"قراءة كتاب" , details:"jjj" ,iscompleted: false},
]
function App() {

   const [open, setOpen] = useState(false);
const [message ,setMessage] = useState ("")
   
  const [todos, setTodos] =useState(todo);


  function showHideToeast(message){
  setOpen(true);
  setMessage(message)
 setTimeout(()=>{
setOpen(false)}, 2000);
}

  return (
    <ThemeProvider theme={theme}>
    <ToDoProvider>
    <ToeastContext.Provider value={{showHideToeast}} >
    <div className="App" style={{display:"flex",justifyContent:"center" ,alignItems:"center", height:"100vh",
    background:"#191b1f",direction:"rtl"}}>

   
    
    <MySnakBar open={open} message={message}/>
      <ToDoList />
      
     
    </div>
    </ToeastContext.Provider>
    </ToDoProvider>
    </ThemeProvider>
  );
}

export default App;
