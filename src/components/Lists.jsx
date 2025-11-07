import React from "react";
import {
  Box,
  List,
  ListItem,
  ListSubheader,
  Collapse,
  ListItemButton,
  ListItemText,
  Divider,
  ListItemIcon,
} from "@mui/material";
import {
  Inbox as InboxIcon,
  Drafts as DraftsIcon,
  ExpandLess as ExpandLessIcon,
  ExpandMore as ExpandMoreIcon,
  StarBorder as StarBorderIcon,
} from "@mui/icons-material";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCoffee } from "@fortawesome/free-solid-svg-icons";
export default function Lists() {
  const [open, setOpen] = React.useState(true);
  const handleInboxMenuOpen = () => {
    setOpen(!open);
  };
  return (
    <Box
      sx={{
        width: "100%",
        maxWidth: 360,
        bgcolor: "background.paper",
        color: "white",
      }}
    >
      <nav aria-label="main mailbo folders">
        <List>
          <ListItem disablePadding>
            <ListItemButton onClick={handleInboxMenuOpen}>
              <ListItemIcon>
                <FontAwesomeIcon icon={faCoffee} />
              </ListItemIcon>
              <ListItemText sx={{ color: "primary" }} primary="Inbox" />
              {open ? (
                <ExpandLessIcon color="primary" />
              ) : (
                <ExpandMoreIcon color="secondary" />
              )}
            </ListItemButton>
          </ListItem>
          <Collapse in={open} timeout="auto" unmountOnExit>
            <List component="div" disablePadding>
              <ListItemButton sx={{ pl: 4 }}>
                <ListItemIcon>
                  <StarBorderIcon />
                </ListItemIcon>
                <ListItemText primary="Starred" />
              </ListItemButton>
            </List>
          </Collapse>

          <ListItem disablePadding>
            <ListItemButton>
              <ListItemIcon>
                <DraftsIcon />
              </ListItemIcon>
              <ListItemText sx={{ color: "gray" }} primary="Drafts " />
            </ListItemButton>
          </ListItem>
        </List>
      </nav>
      <Divider sx={{ my: 1, backgroundColor: "text.dark", height: 4 }} />
      <nav>
        <List>
          <ListItem disablePadding>
            <ListItemButton>
              <ListItemText sx={{ color: "gray" }} primary="Trash" />
            </ListItemButton>
          </ListItem>
          <ListItem disablePadding>
            <ListItemButton component="a" href="#simple-list">
              <ListItemText sx={{ color: "gray" }} primary="Spam" />
            </ListItemButton>
          </ListItem>
        </List>
      </nav>
    </Box>
  );
}
