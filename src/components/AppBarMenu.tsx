import { useState } from "react";
import {
  Box,
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Switch,
  FormControlLabel,
  FormGroup,
  MenuItem,
  Menu,
} from "@mui/material";
import { Menu as MenuIcon, AccountCircle } from "@mui/icons-material";
import AccountBoxIcon from "@mui/icons-material/AccountBox";

const AppBarMenu = () => {
  const [auth, setAuth] = useState(false);
  const [menu, setMenu] = useState(null);
  const open = Boolean(menu);

  const handleMenu = (event: React.MouseEvent<HTMLElement>) => {
    setMenu(event.currentTarget);
  };
  const handleMenuClose = () => {
    setMenu(null);
  };

  const handleProfile = () => {
    setMenu(null);
  };

  return (
    <Box
      sx={{
        flexGrox: 1,
        backgroundColor: "secondary.main;",
        border: "2px solid blue",
      }}
    >
      <FormControlLabel
        label={!auth ? "LogIn" : "LogOut"}
        control={
          <Switch
            color="secondary"
            onChange={(event) => setAuth(event.target.checked)}
          />
        }
      />
      <AppBar position="static" sx={{ zIndex: 1 }}>
        <Toolbar>
          <IconButton
            size="large"
            edge="start"
            color="inherit"
            onClick={handleMenu}
          >
            <MenuIcon />
          </IconButton>
          {console.log(menu)}
          <Menu anchorEl={menu} open={open} onClose={handleMenuClose}>
            <MenuItem onClick={handleMenuClose}> Profile </MenuItem>
            <MenuItem onClick={handleMenu}> My account </MenuItem>
          </Menu>
          <Typography variant="h6"> Photos</Typography>
          <Box sx={{ flexGrow: 1 } /* empty spaced */} />
          {auth && (
            <IconButton
              sx={{ justifyContent: "flex-end" }}
              size="large"
              edge="end"
              color="inherit"
              onClick={() => handleProfile()}
            >
              <AccountBoxIcon />
            </IconButton>
          )}
        </Toolbar>
      </AppBar>
    </Box>
  );
};
export default AppBarMenu;
