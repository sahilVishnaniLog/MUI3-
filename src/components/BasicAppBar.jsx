import react from "react";
import {
  AppBar,
  Box,
  Toolbar,
  Typography,
  Button,
  IconButton,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";

export default function BasicAppBar() {
  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar position={"static"}>
        <Toolbar
          sx={{
            display: "flex",
            flexDirection: "row",
          }}
        >
          <IconButton sx={{ mr: 2 }} size="large" edge="start" color="inherit">
            <MenuIcon />
          </IconButton>

          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            {" "}
            News{" "}
          </Typography>
        </Toolbar>
      </AppBar>
    </Box>
  );
}
