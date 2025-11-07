import * as React from "react";
import List from "@mui/material/List";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemText from "@mui/material/ListItemText";
import ListItemAvatar from "@mui/material/ListItemAvatar";
import Avatar from "@mui/material/Avatar";
import ImageIcon from "@mui/icons-material/Image";
import WorkIcon from "@mui/icons-material/Work";
import BeachAccessIcon from "@mui/icons-material/BeachAccess";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import DeleteIcon from "@mui/icons-material/Delete";

export default function ListFolder() {
  const [selectedIndex, setSelectedIndex] = React.useState(1);
  const handleListItemClick = (event, index) => {
    setSelectedIndex(index);
  };
  return (
    <>
      <Box
        sx={{
          width: "100%",
          maxWidth: 360,
          bgcolor: "#121212",
          color: "#ffffff",
        }}
      >
        <List dense={true}>
          <ListItemButton
            alignItems="flex-start" // for avatar alignment
            sx={{
              "&:hover": {
                bgcolor: "#252525",
              },
            }}
            selected={selectedIndex === 0}
            onClick={(event) => handleListItemClick(event, 0)}
          >
            <Box sx={{ display: "flex", gap: 2, flexDirection: "row" }}>
              <Avatar sx={{ bgcolor: "#757575" }}>
                <ImageIcon sx={{ color: "#121212" }} />
              </Avatar>
              <ListItemText
                primary="Photos"
                secondary="Jan 9,2014"
                primaryTypographyProps={{ fontSize: "1.3rem" }}
                secondaryTypographyProps={{ style: { color: "#b8b8b8" } }}
              />
            </Box>
          </ListItemButton>
          <ListItemButton
            selected={selectedIndex === 1}
            onClick={(event) => handleListItemClick(event, 1)}
            sx={{ "&:hover": { bgcolor: "#252525" } }}
            secondaryAction={
              <IconButton edge="end">
                <DeleteIcon sx={{ color: "#c8c8c8" }} />{" "}
              </IconButton>
            }
          >
            <Box sx={{ display: "flex", gap: 2, flexDirection: "row" }}>
              <Avatar sx={{ bgcolor: "#757575" }}>
                <WorkIcon sx={{ color: "#121212" }} />
              </Avatar>
              <ListItemText
                sx={{
                  "& .MuiListItemText-primary": {
                    fontSize: "1.3rem",
                  },

                  "& .MuiListItemText-secondary": {
                    color: "#b8b8b8",
                  },
                }}
                primary="Work"
                secondary="Jan 7, 2014"
              />
            </Box>
          </ListItemButton>
          <ListItemButton
            selected={selectedIndex === 2}
            onClick={(click) => handleListItemClick(click, 2)}
            sx={{ "&:hover": { bgcolor: "#252525" } }}
          >
            <Box sx={{ display: "flex", gap: 2, flexDirection: "row" }}>
              <ListItemAvatar>
                <Avatar sx={{ bgcolor: "#757575" }}>
                  <BeachAccessIcon sx={{ color: "#121212" }} />
                </Avatar>
              </ListItemAvatar>
              <ListItemText
                primary="Vacation"
                secondary={
                  <React.Fragment>
                    <Typography
                      component="span"
                      variant="body2"
                      sx={{ color: "#b8b8b8", display: "inline" }}
                    >
                      July 20, 2014
                    </Typography>

                    {
                      "     - I'll be in your nneighborhood doing the errands  this weekend"
                    }
                  </React.Fragment>
                }
              />
            </Box>
          </ListItemButton>
        </List>
      </Box>
    </>
  );
}
