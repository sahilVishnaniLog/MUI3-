import {
  FormControl,
  FormLabel,
  Radio,
  RadioGroup,
  FormControlLabel,
  Box,
  FormHelperText,
} from "@mui/material";
import { useState } from "react";
export default function RadioButtons() {
  const [gender, setGender] = useState("");
  const handleGenderChange = (event) => {
    setGender(event.target.value);
  };

  return (
    <>
      {/* <FormLabel id="choose-gender">Gender</FormLabel>
      <FormControl labelId="choose-gender">
        <RadioGroup>
          <FormControlLabel label="female">
            <Radio label="female" value="female">
              {" "}
              Female{" "}
            </Radio>
          </FormControlLabel>
          <FormControlLabel label="male">
            <Radio label="male" value="male">
              {" "}
              Male{" "}
            </Radio>
          </FormControlLabel>
        </RadioGroup>
      </FormControl> */}
      <Box display="flex" alignItems="start">
        <FormControl>
          <FormLabel labelPlacement="start" id="choose-gender">
            {" "}
            Gender{" "}
          </FormLabel>
          <RadioGroup
            name="gender-radio-group"
            value={gender}
            onChange={handleGenderChange}
            row // boolean
          >
            <FormControlLabel
              value="female"
              control={<Radio />}
              label="Female"
              labelPlacement="start"
            />
            <FormControlLabel
              value="male"
              control={<Radio />}
              label="Male"
              labelPlacement="end"
            />
          </RadioGroup>
          <FormHelperText> choose the gender here. </FormHelperText>
        </FormControl>
      </Box>
    </>
  );
}
