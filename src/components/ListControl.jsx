import * as React from "react";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import Checkbox from "@mui/material/Checkbox";
import IconButton from "@mui/material/IconButton";
import CommentIcon from "@mui/icons-material/Comment";
import CheckBoxOutlineBlankIcon from "@mui/icons-material/CheckBoxOutlineBlank";
import CheckBoxIcon from "@mui/icons-material/CheckBox";

const ListItems = ["Line item 1 ", "Line item 2", "Line item 3", "Line item 4"];

export default function CheckboxList() {
  const [selected, setSelected] = React.useState(
    new Array(ListItems.length).fill(false)
  );
  function handleClick(index) {
    const newSelected = [...selected];
    newSelected[index] = !newSelected[index];

    setSelected(newSelected);
  }

  return (
    <>
      <List
        sx={{
          width: "100%",
          maxWidth: 360,
          bgcolor: "#121212",
          height: "100%",
        }}
      >
        {ListItems.map((item, index) => (
          <ListItem
            selected={selected[index]}
            key={index}
            disablePadding
            secondaryAction={
              <IconButton
                edge="end"
                aria-label="delete"
                color="#ffffff"
                sx={{ zIndex: 2, "@:hover": { color: "#922c2cff" } }}
              >
                <CommentIcon sx={{ color: "#ffffff" }} />
              </IconButton>
            }
            sx={{ zIndex: 1, "&:hover": { bgcolor: "#252525" } }}
            onClick={() => handleClick(index)}
          >
            <ListItemIcon>
              {selected[index] ? (
                <CheckBoxIcon
                  sx={{ color: "#bebebe", ml: 1, color: "primary.light" }}
                />
              ) : (
                <CheckBoxOutlineBlankIcon sx={{ color: "#bebebe", ml: 1 }} />
              )}{" "}
            </ListItemIcon>
            <ListItemText sx={{ color: "#ffffff" }} primary={item} />
          </ListItem>
        ))}
      </List>
    </>
  );
}
