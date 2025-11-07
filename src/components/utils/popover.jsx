import { Box, Button, Popover, Typography, Divider } from "@mui/material";
import { useState } from "react";
export default function MyPopover() {
  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);
  const handleClose = (event, reason) => {
    if (reason && reason === "backdropClick") {
      return;
    }
    setAnchorEl(null);
  };
  const handleAnchorButton = (event) => {
    setAnchorEl(anchorEl ? null : event.currentTarget);
  };

  return (
    <>
      <Button variant="contained" onClick={handleAnchorButton}>
        hello
      </Button>
      <Popover
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "right",
        }}
        disableEnforceFocus
        hideBackdrop
        BackdropProps={{
          sx: {
            pointerEvents: "none",
          },
        }}
        slotProps={{
          root: {
            sx: {
              pointerEvents: "none",
            },
          },
          paper: {
            sx: {
              pointerEvents: "auto",
            },
          },
        }}
        transformOrigin={{}}
        open={open}
        anchorEl={anchorEl}
        onClose={handleClose}
      >
        <Box
          sx={{
            p: 2,
            bgcolor: "primary.light",
            color: "secondary.dark",
            m: 2,
            width: "250px",
            height: "100px",
          }}
        >
          <Typography> hello </Typography>

          <Button> sign in </Button>
        </Box>
      </Popover>
      <Divider />
    </>
  );
}
