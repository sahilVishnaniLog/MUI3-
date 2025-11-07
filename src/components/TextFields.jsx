import { TextField, Stack, InputAdornment } from "@mui/material";
import GoogleIcon from "@mui/icons-material/Google";
import { useState } from "react";
export default function TextFields() {
  const [value, setValue] = useState("");
  const [isBlurred, setIsBlurred] = useState(false);
  const handleAddedValue = (event) => {
    setValue(event.target.value);
  };
  const handleOnKeyDown = (event) => {
    if (event.key == "Enter") {
      const newValue = event.target.value + "@gmail.com";
      setValue(newValue);
      console.log(newValue);
      setIsBlurred(true);
    }
  };
  return (
    <>
      <Stack spacing={2} direction={"row"}>
        <TextField
          onChange={handleAddedValue}
          onKeyDown={handleOnKeyDown}
          value={value}
          helperText="enter your name here"
          color="standard"
          variant="outlined"
          helperText="enter your email here "
          id="standard"
          label="Email"
          color="standard"
          variant="outlined"
          InputProps={{
            endAdornment: !isBlurred ? (
              <InputAdornment> @gmail.com</InputAdornment>
            ) : null,
            startAdornment: (
              <InputAdornment>
                {" "}
                <GoogleIcon />{" "}
              </InputAdornment>
            ),
          }}
          sx={{ width: "50%" }}
        />
        <TextField
          helperText="must contain at least 8 characters and a number and a special charactrer"
          placeholder="ennter your password here"
          id="modified"
          type="password"
          label="Password"
          color="primary"
          variant="outlined"
          sx={{ "& .MuiFormHelperText-root": { color: "red" } }}
        />
      </Stack>
    </>
  );
}
