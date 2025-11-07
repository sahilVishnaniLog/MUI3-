import React from "react";
import { styled, alpha } from "@mui/material/styles";
import {
  AppBar,
  Box,
  Toolbar,
  IconButton,
  Typography,
  InputBase,
  InputAdornment,
  Divider,
  Drawer,
  List,
  ListItem,
  ListItemText,
  ListItemButton,
  Button,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import SearchIcon from "@mui/icons-material/Search";

const ExpandingInputBase = styled(InputBase)(({ theme }) => ({
  width: "150px",
  transition: theme.transitions.create("width", {
    duration: theme.transitions.duration.shorter,
  }),

  "&.Mui-focused": {
    width: "250px",
  },
}));
export default function AppBarSearches() {
  return (
    <Box>
      <AppBar position="relative">
        <Toolbar>
          <IconButton edge="start" color="inherit">
            <MenuIcon />
          </IconButton>
          <Typography>MUI</Typography>
          <Box sx={{ flexGrow: 1 } /* empty spaced */} />
          <ExpandingInputBase
            sx={{
              bgcolor: "primary.light",
              borderRadius: "5px",
              "&:hover": { bgcolor: "primary.dark" },
            }}
            placeholder="Search..."
            color="inherit"
            startAdornment={
              <InputAdornment position="start">
                <SearchIcon />
              </InputAdornment>
            }
          />
        </Toolbar>
      </AppBar>
    </Box>
  );
}
