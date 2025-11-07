import React from "react";
import { TextField, Autocomplete } from "@mui/material";
import top100Films from "../assets/top100Films";

export default function ComboBox() {
  return (
    <>
      <Autocomplete
        options={top100Films}
        sx={{ width: 300 }}
        renderInput={(params) => <TextField {...params} label="Movies" />}
      />
    </>
  );
}
