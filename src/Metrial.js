// import { Button, Stack } from '@mui/material'
// import React from 'react'

// export default function Metrial() {
//   return (
//     <div>
//      <Button  onclick={()=>{ alert("clicked")}}color="secondary" size="small">Secondary</Button>
// <Button variant="contained" color="success">
//   Success
// </Button>
// <Button variant="outlined" color="error">
//   Error
// </Button> 
//     </div>
//   )
// }
import * as React from 'react';
import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import Typography from '@mui/material/Typography';
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';
import Container from '@mui/material/Container';
import Switch from '@mui/material/Switch';
import Collapse from '@mui/material/Collapse';

export default function AccordionExpandIcon() {
  const label = { inputProps: { 'aria-label': 'Switch demo' } };
  const [checked, setChecked] = React.useState(true);
  return (
    <div>
    <Container maxWidth="md" style={{marginTop:"100px"}} >

      <Accordion>
        <AccordionSummary
          expandIcon={<ArrowDownwardIcon />}
          aria-controls="panel1-content"
          id="panel1-header"
        >
          <Typography component="span">Accordion 1</Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Typography>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse
            malesuada lacus ex, sit amet blandit leo lobortis eget.
          </Typography>
        </AccordionDetails>
      </Accordion>
      <Accordion>
        <AccordionSummary
          expandIcon={<ArrowDropDownIcon />}
          aria-controls="panel2-content"
          id="panel2-header"
        >
          <Typography component="span">Accordion 2</Typography>
        </AccordionSummary>
        <AccordionDetails>
           <Switch {...label}  value={checked} onChange={()=> {setChecked((prev) => !prev)}} defaultChecked />
        </AccordionDetails>
      </Accordion>
      </Container>
       <Collapse in={checked} collapsedSize={100}>
        <div style={{height:"400px", backgroundColor:"orange",width:"850px" ,marginLeft:"340px" }}>
        <h1>hello world</h1>
      </div>
       </Collapse>
      
    </div>
  );
}