import React from 'react';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
// import CardActions from '@mui/material/CardActions';
import Grid from '@mui/material/Grid';
import CheckIcon from '@mui/icons-material/Check';
import IconButton from '@mui/material/IconButton';

import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import { useContext } from 'react';
import {useTodoDispatch} from '../contexts/TodoContext';
import {ToeastContext} from "../contexts/ToeastContext";
import TextField from '@mui/material/TextField';

import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import { Details } from '@mui/icons-material';

import { useState } from 'react';





export default function ToDo({todoo ,showDelete }) {
// const {todos ,dispatch}=useTodos();
const dispatch =useTodoDispatch();
  const [showUpdate , setShowUpdate] = useState(false);
  // const [showUpdate , setShowUpdate] = useState(false);
const [updateTOdO , setupdateTOdO] = useState({title:todoo.title , details:todoo.details});

console.log(todoo);

   
   const { showHideToeast } =useContext(ToeastContext);  
  function handlecheck(){
  dispatch({type:"toogleCompleted" , payload:todoo})
      // setTodos(updatetodo)
     
    showHideToeast("تم التعديل بنجاح")

  }

  


   function handleDelete(){
   showDelete(todoo)
   }
   


   
   function handleUpadateConfirm() {
  dispatch({
    type: "update",
    payload: {
      id: todoo.id,
      title: updateTOdO.title,
      details: updateTOdO.details
    }
  });

  setShowUpdate(false);
  showHideToeast("تم تغيير المهمة بنجاح");
}
     function handleeUpdateClick(){
   setShowUpdate(true);
  }
   function handleUpdateClose(){
setShowUpdate(false);
  }
  return (
    <div>
  {/* update dialog */}

    <Dialog
 style={{direction:"rtl"}}
 onClose={handleUpdateClose}
        open={showUpdate}
      
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
      >
        <DialogTitle id="alert-dialog-title">
         تعديل مهمة 
        </DialogTitle>
        <DialogContent>
          <TextField
              autoFocus
              required
              margin="dense"
              id="name"
              name="email"
              label="عنوان المهمة"
              
              fullWidth
              variant="standard"
              value={updateTOdO.title}
              onChange={(e)=>{setupdateTOdO({...updateTOdO,title:e.target.value})}}
            />
              <TextField
              autoFocus
              required
              margin="dense"
              id="name"
              name="email"
              label="التفاصيل"
              
              fullWidth
              variant="standard"
               value={updateTOdO.details}
              onChange={(e)=>{setupdateTOdO({...updateTOdO,details:e.target.value})}}
            />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleUpdateClose} >اغلاق</Button>
          <Button  autoFocus onClick={handleUpadateConfirm}>
            تأكيد
          </Button>
        </DialogActions>
      </Dialog>

    {/* update dialog */}
      
  
    
    <Card className='cardtodo' style={{minwidth:"275" ,backgroundColor:"#283593" ,color:"white" ,marginTop:"5px"}} >
        <CardContent>
         <Grid container spacing={2}>
        <Grid size={8}>
           <Typography variant="h5" style={{textAlign:"right" , textDecoration : todoo.iscompleted ?"line-through" :"none"}}>
       {todoo.title}
      </Typography>
         <Typography variant="h6" sx={{textAlign:"right"}}>
{todoo.details}

      </Typography>
        </Grid>
        <Grid size={4} display='flex' justifyContent="space-around" alignItems="center" >
           <IconButton onClick={()=> {handlecheck();}} className='iconbutton' aria-label="delete" style={{color:todoo.iscompleted ? "white":"#8bc34a" ,backgroundColor:todoo.iscompleted ? "#8bc34a":"white" , border: "solid #8bc34a 3px " }}>
        <CheckIcon />
      </IconButton>

       <IconButton 
       onClick ={handleeUpdateClick} className='iconbutton' aria-label="delete" style={{color:"#1769aa" ,backgroundColor:"white" , border: "solid #1769aa 3px " }}>
        <EditIcon />
      </IconButton>

       <IconButton onClick={handleDelete} className='iconbutton' aria-label="delete" style={{color:"#b23c17" ,backgroundColor:"white" , border: "solid #b23c17 3px " }} >
        <DeleteIcon />
      </IconButton>
        </Grid>
        
      </Grid>
    
      
    </CardContent>
   
    </Card>
    </div>
  )
}
