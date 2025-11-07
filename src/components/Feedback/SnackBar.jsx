import { useState, Fragment } from "react";
import {
  Button,
  Snackbar,
  Alert,
  IconButton,
  SnackbarContent,
} from "@mui/material";

import CloseIcon from "@mui/icons-material/Close";

//  has higher zIndex, unlike alert or toast
// alert has lower zIndex it cant be closed by user
// Toast
export default function SnackBar() {
  const [open, setOpen] = useState(false);

  const handleClick = () => {
    setOpen(true);
  };
  const handleClose = (event, reason) => {
    if (reason === "clickaway") {
      return;
    }
    setOpen(false);
  };
  const action = (
    <Fragment>
      <Button color="secondary" size="small" onClick={handleClose}>
        UNDO
      </Button>
      <IconButton sie="small" color="inherit" onClick={handleClose}>
        <CloseIcon fontSize="small" />
      </IconButton>
    </Fragment>
  );
  return (
    <>
      <Button variant="text" onClick={handleClick}>
        {" "}
        Archive{" "}
      </Button>

      <SnackbarContent key={1} message="I Love snacks" action={action} />
      <SnackbarContent key={2} message="I hate snacks" action={action} />

      <Alert severity="success"> Notes archived Successfully </Alert>
    </>
  );
}
