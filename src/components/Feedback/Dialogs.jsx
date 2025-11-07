import {
  Dialog,
  Button,
  Box,
  Stack,
  DialogTitle,
  DialogContent,
  DialogActions,
  Avatar,
  Typography,
  Slide,
} from "@mui/material";
import * as React from "react";
import PersonIcon from "@mui/icons-material/Person";
import AddIcon from "@mui/icons-material/Add";
const Transition = React.forwardRef(function Transition(props, ref) {
  return <Slide direction="up" ref={ref} {...props} />;
});
export default function Dialogs() {
  const [open, setOpen] = React.useState(false);
  const [account, setAccount] = React.useState(null);
  const [openForm, setOpenForm] = React.useState(false);
  return (
    <>
      <Stack sx={{ alignItems: "center", gap: 2 }}>
        <Box> Selected : {account}@gmail.com </Box>

        <Button variant={"outlined"} onClick={() => setOpen(true)}>
          {" "}
          OPEN SIMPLE DIALOG{" "}
        </Button>
        <Dialog open={open} onClick={() => setOpen(false)}>
          {" "}
          <DialogTitle> Set backup account </DialogTitle>
          <DialogContent onClick={() => setAccount("username")}>
            <Box sx={{ display: "flex", flexDirection: "row", gap: 2 }}>
              <Avatar sx={{ bgcolor: "#bbdefb" }}>
                {" "}
                <PersonIcon sx={{ color: "#1e88e5" }} />{" "}
              </Avatar>
              <Typography sx={{ pt: 1 }}> username@gmail.com</Typography>
            </Box>
          </DialogContent>
          <DialogContent onClick={() => setAccount("user02")}>
            <Box sx={{ display: "flex", flexDirection: "row", gap: 2 }}>
              <Avatar sx={{ bgcolor: "#bbdefb" }}>
                {" "}
                <PersonIcon sx={{ color: "#1e88e5" }} />{" "}
              </Avatar>
              <Typography sx={{ pt: 1 }}> user02@gmail.com</Typography>
            </Box>
          </DialogContent>
          <DialogContent>
            <Box sx={{ display: "flex", flexDirection: "row", gap: 2 }}>
              <Avatar sx={{ bgcolor: "#bbdefb" }}>
                {" "}
                <AddIcon
                  sx={{ color: "#1e88e5", height: "24px", width: "24px" }}
                />{" "}
              </Avatar>
              <Typography sx={{ pt: 0.7 }}> Add account </Typography>
            </Box>
          </DialogContent>
        </Dialog>

        <Dialog open={open} slots={{ transition: Transition }}>
          <DialogTitle>Use Google's location service ?</DialogTitle>
          <DialogContent>
            Let Google help apps determine location. This means sending
            anonymmous location data to Google, even whern no apps are running.
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setOpen(false)}> DISAGREE</Button>
            <Button onClick={() => setOpen(false)}> AGREE</Button>
          </DialogActions>
        </Dialog>
      </Stack>
      <Stack sx={{ alignItems: "center", gap: 2 }}>
        <Button variant="outlined" onClick={() => setOpenForm(true)}>
          {" "}
          OPEN FORM DIALOG
        </Button>
        <Dialog open={openForm} onClick={() => setOpenForm(false)}></Dialog>
      </Stack>
    </>
  );
}
