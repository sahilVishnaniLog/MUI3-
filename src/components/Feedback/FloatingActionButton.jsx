import { Fab, Typography, IconButton } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import SaveIcon from "@mui/icons-material/Save";
export default function FloatActionButton() {
  return (
    <>
      {" "}
      <Fab color="primary" aria-label="add">
        <AddIcon />
      </Fab>{" "}
      <IconButton
        sx={{ bgcolor: "primary.main" }}
        color="primary"
        aria-label="add"
      >
        <SaveIcon />
      </IconButton>{" "}
      <Fab color="primary" aria-label="add">
        <Typography> ACCEPT TERMS</Typography>
      </Fab>{" "}
    </>
  );
}
