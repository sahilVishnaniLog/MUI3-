import { useState } from "react";
import {
  Paper,
  List,
  ListItemButton,
  ListItemText,
  ListItemIcon,
  Checkbox,
} from "@mui/material";

const defaultItems = [0, 1, 2, 3, 4];

const CustomList = ({ items = defaultItems }) => {
  const [checked, setChecked] = useState([]);
  const handleToggle = (value) => () => {
    const currentIndex = checked.indexOf(value); // return -1 if not found the value inside the array (list ) otherwise return the index of the value inside the array

    const newChecked = [...checked]; // shallow copy

    if (currentIndex === -1) {
      // when not found in the array ( list ) we push the value inside the array at the last index

      newChecked.push(value);
    } else newChecked.splice(currentIndex, 1); // when found in the array (list) we remove the value from the array and patch the array as normal with shifted values

    setChecked(newChecked);
    console.log(newChecked);
  };

  return (
    <>
      <Paper
        sx={{
          bgcolor: "primary.light",
          width: 200,
          height: 230,
          overflow: "auto",
        }}
      >
        <List dense component="div" role="list">
          {items.map((value) => {
            const labelId = `transfer-list-item-${value}-label`;

            return (
              <ListItemButton key={value} onClick={handleToggle(value)}>
                <Checkbox
                  checked={checked.includes(value)}
                  tabIndex={-1}
                  disableRipple
                />

                <ListItemText id={labelId} primary={`List item ${value + 1}`} />
              </ListItemButton>
            );
          })}
        </List>
      </Paper>
    </>
  );
};
export default CustomList;
