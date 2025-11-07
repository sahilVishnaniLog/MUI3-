import {
  Select,
  MenuItem,
  Box,
  InputLabel,
  TextField,
  FormControl,
} from "@mui/material";
import { useState } from "react";
export default function MUISelect() {
  const [value, setValue] = useState([]);
  const [valueSelect, setValueSelect] = useState([]);
  console.log(value);
  const handleOnChange = (event) => {
    setValue(event.target.value);
  };
  const handleSelectChange = (event) => {
    setValueSelect(event.target.value);
  };
  return (
    <>
      <FormControl fullWidth>
        <InputLabel id="choose"> choose </InputLabel>
        <Select
          labelId="choose"
          value={valueSelect}
          onChange={handleSelectChange}
          multiple
          variant="filled"
        >
          <MenuItem value={1}> one </MenuItem>
          <MenuItem value={2}> two </MenuItem>
          <MenuItem value={3}> three </MenuItem>
        </Select>
      </FormControl>
      <Box width="50%">
        <TextField
          error
          select
          fullWidth
          label="choose"
          variant="outlined"
          onChange={handleOnChange}
          value={value}
          slotProps={{
            select: {
              multiple: true,
            },
          }}
        >
          <MenuItem value={2}> two </MenuItem>
          <MenuItem value={3}> three </MenuItem>
          <MenuItem value={4}> four </MenuItem>
        </TextField>
      </Box>
    </>
  );
}
