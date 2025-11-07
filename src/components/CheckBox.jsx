import {
  Box,
  Checkbox,
  FormControl,
  FormLabel,
  FormGroup,
  FormControlLabel,
} from "@mui/material";
import BookmarkIcon from "@mui/icons-material/Bookmark";
import BookmarkBorderIcon from "@mui/icons-material/BookmarkBorder";
import { styled } from "@mui/material/styles";
import { useState } from "react";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
export default function CheckBox() {
  const [acceptTnC, setAcceptTnC] = useState(true);
  const [checkBoxes, setCheckBoxes] = useState([]);
  const handlecheckBoxChanges = (event) => {
    const value = event.target.value;
    if (checkBoxes.includes(value)) {
      setCheckBoxes(checkBoxes.filter((item) => item !== value));
      console.log(checkBoxes.filter((item) => item !== value));
    } else {
      setCheckBoxes([...checkBoxes, value]);
      console.log([...checkBoxes, value]);
    }
  };
  return (
    <>
      <Box>
        <FormControlLabel
          label="label"
          control={
            <Checkbox
              checked={acceptTnC}
              onChange={(event) => setAcceptTnC(event.target.checked)}
            />
          }
        />
      </Box>
      <Box>
        <Checkbox
          size="large"
          checked={acceptTnC}
          onChange={(event) => setAcceptTnC(event.target.checked)}
          icon={<BookmarkBorderIcon />}
          checkedIcon={<BookmarkIcon />}
        />
      </Box>
      <Box>
        <FormControl>
          <FormLabel>check boxes</FormLabel>
          <FormGroup>
            <FormControlLabel
              label="first checkBox"
              control={
                <Checkbox
                  value="first"
                  checked={checkBoxes.includes("first")}
                  onChange={handlecheckBoxChanges}
                />
              }
            />
            <FormControlLabel
              label="second checkBox"
              control={
                <Checkbox
                  value="second"
                  checked={checkBoxes.includes("second")}
                  onChange={handlecheckBoxChanges}
                />
              }
            />
            <FormControlLabel
              label="third  checkBox"
              control={
                <Checkbox
                  value="third"
                  checked={checkBoxes.includes("third")}
                  onChange={handlecheckBoxChanges}
                />
              }
            />
          </FormGroup>
        </FormControl>
      </Box>
    </>
  );
}
