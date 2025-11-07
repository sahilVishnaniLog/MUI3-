import { Box, Button, Popper, Typography, Divider } from "@mui/material";
import { useState } from "react";
const style = {
  p: 2,
  bgcolor: "primary.light",
  color: "secondary.dark",
  m: 2,
  width: "250px",
  height: "100px",
};

export default function Poppers() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Popper>
        <Typography> inside of a popper </Typography>
      </Popper>   
      <Popper onClick={() => setOpen(false)}>
        <Box sx={style}>
          <Typography> inside of a popper </Typography>
        </Box>
      </Popper>
      <Divider />{" "}
    </>
  );
}
