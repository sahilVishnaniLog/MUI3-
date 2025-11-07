import React from "react";
import { Box, Chip, Stack, Avatar, Paper } from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import FaceIcon from "@mui/icons-material/Face";
import TagFacesIcon from "@mui/icons-material/TagFaces";

const ChipItems = ["Angular", "React", "Vue.js", "Polymer", "jQuery"];

export default function Chips() {
  const [chipData, setChipData] = React.useState(ChipItems);
  function handleDelete(chipToDelete) {
    const newChipData = chipData.filter((chip) => chip !== chipToDelete);
    setChipData(newChipData);
  }

  return (
    <>
      <Stack
        direction="row"
        spacing={2}
        sx={{ p: 1, display: "flex", justifyContent: "center" }}
      >
        <Chip
          onClick={() => alert("you clicked the Chip.")}
          label="Chip Filled"
        />
        <Chip onClick label="outlined-onClick" variant="outlined" />
        <Chip
          onDelete={() => alert("you should not see this")}
          label="outlined onDelete"
          variannt="outlined"
        />
        <Chip
          onDelete={() => alert("you press the delete Button")}
          label="Delete+Click"
          onClick={() => alert("You clicked  the Chip")}
          deleteIcon={<DeleteIcon />}
        />
        <Chip
          component="a"
          href="#basic-chip"
          label="link"
          variant="filled"
          clickable
        />
        <Chip avatar={<Avatar alt="Natcha"> M </Avatar>} label="Chip-Avatar" />
        <Chip
          size="small"
          color="success"
          icon={<FaceIcon />}
          avatar={
            <Avatar
              alt="Natcha"
              src="https://plus.unsplash.com/premium_photo-1690407617542-2f210cf20d7e?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8cHJvZmlsZXxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=700"
            >
              {" "}
            </Avatar>
          }
          label="Chip-Avatar"
          variant="outlined"
        />
        <Chip
          size="large"
          color="primary"
          icon={<FaceIcon />}
          label="Chip-Avatar"
        />
        <Chip
          sx={{
            height: "auto",

            width: "200px",
            "& .MuiChip-label": { whiteSpace: "normal", display: "block" },
          }}
          label="this a very long boring sentence and its written with one purpose s
          dont you sweat it "
        />
      </Stack>
      <Box sx={{ p: 2, display: "flex", justifyContent: "center" }}>
        <Paper
          spacing={2}
          sx={{
            p: 1,
            m: 1,
            display: "flex",
            flexWrap: "wrap",
            gap: 1,
            bgcolor: "primary.dark",
            maxWidth: "500px",
          }}
        >
          {chipData.map((item, index) => {
            if (item === "React") {
              return (
                <Chip color="secondary.contrastText" key={index} label={item} />
              );
            } else {
              return (
                <Chip
                  key={index}
                  label={item}
                  onDelete={() => handleDelete(item)}
                  color="secondary.contrastText"
                />
              );
            }
          })}
        </Paper>
      </Box>
    </>
  );
}
