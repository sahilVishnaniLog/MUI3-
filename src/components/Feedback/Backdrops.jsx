import { Backdrop, Button, CircularProgress } from "@mui/material";
import { useState } from "react";
export default function Backdrops() {
  const [open, setOpen] = useState(false);
  const handleOpen = () => {
    setOpen(true);
  };
  return (
    <>
      <Button onClick={handleOpen}>Show Backdrop</Button>
      <Backdrop open={open} onClick={() => setOpen(false)}>
        {" "}
        <CircularProgress />{" "}
      </Backdrop>
    </>
  );
}
