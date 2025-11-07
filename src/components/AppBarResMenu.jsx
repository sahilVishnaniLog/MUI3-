import { useState } from "react";
import {
  Box,
  AppBar,
  Toolbar,
  IconButton,
  Typography,
  Menu,
  MenuItem,
  Avatar,
  Tooltip,
  Button,
} from "@mui/material";
import { Adb as AdbIcon } from "@mui/icons-material";

const pages = ["Products", "Pricing", "Blog"];
const settings = ["Profile", "Account", "Dashboard", "Logout"];

export default function AppBarRexMenu() {
  const [anchorEl, setAnchorEl] = useState(null);
  const handleProfile = (event) => {
    setAnchorEl(event.currentTarget);
  };
  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  return (
    <Box>
      <AppBar position="static" sx={{ zIndex: 2 }}>
        <Toolbar>
          <AdbIcon sx={{ mr: 2 }} />
          <Typography
            variant="h6"
            href="#app-bar-with-responsive-menu"
            sx={{
              mr: 2,
              display: { xs: "none", md: "flex" },
              fontFamily: "monospace",
              fontWeight: 700,
              lettetSpacing: ".3rem",
              color: "inherit",
              textDecoration: "none",
              cursor: "pointer",
            }}
          >
            LOGO
          </Typography>
          <Box sx={{ flexGrow: 1, display: "flex", flexDirection: "row" }}>
            {pages.map((page) => (
              <Button
                sx={{
                  my: 2,
                  color: "white",
                  display: "block",
                  "&:hover": {
                    backgroundColor: "primary.dark",
                    boxShadow: "0px 4px 10px rgba(0,0,0,0.25) ", // add A shadow
                  },
                }}
                key={page}
              >
                {" "}
                {page}{" "}
              </Button>
            ))}
          </Box>
          <Box sx={{ flexGrow: 1 }} />
          <Tooltip title="Open settings">
            <Avatar
              alt="sergi Roberto"
              src="https://plus.unsplash.com/premium_photo-1690407617542-2f210cf20d7e?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=387"
              onClick={handleProfile}
            />
          </Tooltip>
          <Menu
            anchorEl={anchorEl}
            open={Boolean(anchorEl)}
            onClose={handleMenuClose}
          >
            {settings.map((setting) => (
              <MenuItem onClick={handleMenuClose} key={setting}>
                {" "}
                {setting}{" "}
              </MenuItem>
            ))}
          </Menu>
        </Toolbar>
      </AppBar>
    </Box>
  );
}
