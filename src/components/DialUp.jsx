import * as React from "react";
import { Box, SpeedDial, SpeedDialAction, SpeedDialIcon } from "@mui/material";
import {
  Save as SaveIcon,
  Share as ShareIcon,
  Print as PrintIcon,
  FileCopy as FileCopyIcon,
  Edit as EditIcon,
} from "@mui/icons-material";

const actions = [
  { icon: <SaveIcon />, name: "Save" },
  { icon: <ShareIcon />, name: "Share" },
  { icon: <PrintIcon />, name: "Print" },
  { icon: <FileCopyIcon />, name: "Copy" },
];

export default function DialUp() {
  const [open, setOpen] = React.useState(false);

  const handleOpen = () => {
    setOpen(true);
  };
  const handleClose = () => {
    setOpen(false);
  };

  return (
    <Box sx={{ height: 320, transform: "translateZ(0px)", flexGrow: 1 }}>
      <SpeedDial
        ariaLabel="DialUp SpeedDial"
        open={open}
        onOpen={handleOpen}
        onClose={handleClose}
        sx={{ position: "absolute", bottom: 16, right: 16 }}
        icon={<SpeedDialIcon openIcon={<EditIcon />} />}
      >
        {actions.map((action) => (
          <SpeedDialAction
            key={action.name}
            icon={action.icon}
            slotProps={{ tooltip: { open: true, title: action.name } }}
            onClick={handleClose}
          />
        ))}
      </SpeedDial>
    </Box>
  );
}
