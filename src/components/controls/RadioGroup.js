import React from 'react'
import { FormLabel, RadioGroup as MUIRadioGroup} from '@material-ui/core';
import { FormControl, FormControlLabel, Radio } from '@material-ui/core'; 

export default function RadioGroup(props) {
  const {label,name, value, onChange, items} = props;
  return (
    <FormControl>
      <FormLabel>{label}</FormLabel>
      <MUIRadioGroup row  
        name={name}
        value={value}
        onChange={onChange}>
        {items.map(item => (
          <FormControlLabel key={item.id} value={item.id} control={<Radio />} label={item.title} />
        ))}  
      </MUIRadioGroup>
     </FormControl >
  )
}
