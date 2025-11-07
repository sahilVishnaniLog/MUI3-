import { useState } from "react";
import { Modal, Button, Typography, Box } from "@mui/material";

const style = {
  postion: "fixed",
  width: "50%",
  height: "60%",
  top: "50%",
  left: "50%",
  tranform: "translate(-50%, -50%)",
  bgcolor: "background.paper",
  boxShadow: 24,
  p: 4,
};
export default function Modals() {
  const [open, setOpen] = useState(false);
  const [openChild, setOpenChild] = useState(false);

  return (
    <>
      {" "}
      <Button onClick={() => setOpen(!open)}>
        {open ? "close" : "open"} Modal
      </Button>
      <Modal sx={{ m: "4rem" }} open={open} onClose={() => setOpen(false)}>
        <Box sx={style}>
          <Typography>show modal</Typography>

          <Button onClick={() => setOpenChild(!openChild)}>
            open child modal
          </Button>
        </Box>
      </Modal>{" "}
      <Modal
        disableEnforceFocus
        id="child-modal"
        open={openChild}
        onClose={() => setOpenChild(false)}
      >
        <Box sx={style}>
          <Typography>we are inside child modal</Typography>
        </Box>
      </Modal>
    </>
  );
}
