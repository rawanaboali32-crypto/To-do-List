import React from 'react';
import CssBaseline from '@mui/material/CssBaseline';
import Container from '@mui/material/Container';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Divider from '@mui/material/Divider';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
// import FormatAlignLeftIcon from '@mui/icons-material/FormatAlignLeft';
// import FormatAlignCenterIcon from '@mui/icons-material/FormatAlignCenter';
// import FormatAlignRightIcon from '@mui/icons-material/FormatAlignRight';
// import FormatAlignJustifyIcon from '@mui/icons-material/FormatAlignJustify';
import ToDo from './ToDo';
import Grid from '@mui/material/Grid';
import TextField from '@mui/material/TextField';
// import { Details } from '@mui/icons-material';
import { useContext } from 'react';
import { Todoscontext } from '../contexts/TodoContext';
import {ToeastContext} from "../contexts/ToeastContext";
import { useState } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { LocalShippingTwoTone } from '@mui/icons-material';
import { useEffect , useMemo ,useReducer } from 'react';
import toDoReduser from "../reduser/toDoReduser";

import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';

import { Details } from '@mui/icons-material';
import { type } from '@testing-library/user-event/dist/type';

import {useTodos ,useTodoDispatch} from "../contexts/TodoContext"



export default function ToDoList({todoo}) {



const todos=useTodos();
const dispatch =useTodoDispatch();
const [dialogToDO ,setdialogToDO] =useState()
  const [showDialog , setShowDialog] = useState(false);
   

   
const { showHideToeast } =useContext(ToeastContext);

    const [titleInputs ,settitileinput]=useState()
    const [displayTodos ,setDisplayTodos]=useState("all")
   
    const completedTodos =useMemo(()=>{

  return  todos.filter((t)=>
{return t.iscompleted});
    } , [todos]);

  
    const notcompletedTodos =useMemo(()=>{
return todos.filter((t)=>
{return !t.iscompleted});
    } , [todos]);
    
   

      
let todostobe = todos
if(displayTodos == "completed"){
 todostobe = completedTodos

}else if  (displayTodos == "non-completed"){
todostobe = notcompletedTodos
}else {
  todostobe =todos
}
    
  

   useEffect(()=>{
   
    dispatch ({type:"get"});
   },  []) ; 
    function hanaleAddClick(){

dispatch({type :"add" ,payload:{newTitle:titleInputs}})

settitileinput("");
showHideToeast("تمت اضافة مهمة جديدة بنجاح")

    }
    function changeDisplay(e){
      setDisplayTodos(e.target.value)
    }



    function handleDeleteClose(){
     setShowDialog(false);
   }
   function openDeleteDialog (todo){
    setdialogToDO(todo)
 setShowDialog(true);
   }

   function handleconfirm(){
 dispatch({type :"delete" ,payload:dialogToDO})
    setShowDialog(false);
    showHideToeast("تم الحذف بنجاح")
   }

     const todojs=todostobe.map((t) =>{
    return <ToDo key={t.id} todoo={t} showDelete={openDeleteDialog}  /> })




    
     
  
    

  
  return (
    <>
        {/*  */}
       <Dialog
       style={{direction:"rtl"}}
       onClose={handleDeleteClose}
              open={showDialog}
            
              aria-labelledby="alert-dialog-title"
              aria-describedby="alert-dialog-description"
            >
              <DialogTitle id="alert-dialog-title">
               هل انت متاكد من حذف المهمة ؟
              </DialogTitle>
              <DialogContent>
                <DialogContentText id="alert-dialog-description">
                لا يمكنك التراجع عن الحذف بعد اتمامه
                </DialogContentText>
              </DialogContent>
              <DialogActions>
                <Button onClick={handleDeleteClose} >اغلاق</Button>
                <Button  autoFocus onClick={handleconfirm}>
                  نعم قم بالحذف
                </Button>
              </DialogActions>
            </Dialog>
      
          {/*  */}

     

        
       <Container maxWidth="sm" style={{background:"white"}}>
        <CardContent style={{maxHeight:"80VH", overflow:"scroll" }}>
      <Typography variant="h1" style={{fontWeight:"bold"}}>
        مهامي
      </Typography>
      <Divider />

      {/*  */}
      <ToggleButtonGroup 
  value={displayTodos}
  exclusive
  onChange={(e, newValue) => {
    if (newValue !== null) {
      setDisplayTodos(newValue);
    }
  }}
  style={{direction:"ltr",marginTop:"30px", color:"primary"}} 
>
  <ToggleButton value="non-completed">غير المنجز</ToggleButton>
  <ToggleButton value="completed">المنجز</ToggleButton>
  <ToggleButton value="all">الكل</ToggleButton>
</ToggleButtonGroup>

      {/*  */}

      {todojs}
      {/*  */}
      <Grid container spacing={2} style={{marginTop:"20px" }}>
         <Grid size={8} display='flex' justifyContent="space-around" alignItems="center" >
<TextField style={{width:"100%"}} id="outlined-basic" label="عنوان المهمة" variant="outlined"
value={titleInputs} onChange={(e)=>{settitileinput(e.target.value)}} />
         </Grid>
          <Grid size={4} display='flex' justifyContent="space-around" alignItems="center" >
   <Button  variant="contained" style={{width:"100%" ,height:"100%"}} onClick={() =>{hanaleAddClick()}}
   >اضافة</Button>
         </Grid>
      </Grid>
      {/*  */}
      
    </CardContent>
    
      </Container>
    </>
     
  )
}

