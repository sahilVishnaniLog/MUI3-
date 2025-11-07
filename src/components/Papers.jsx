import * as React from "react";
import Box from "@mui/material/Box";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
export default function Papers() {
  return (
    <>
      <Box
        sx={{
          bgcolor: "secondary.light",
          display: "flex",
          flexWrap: "wrap",
          "&> : not(style) ": {
            m: 1,
            width: 128,
            height: 128,
          },
        }}
      >
        <Paper square sx={{ backgroundColor: "primary.light" }} elevation={0}>
          <Typography sx={{ mr: 2, ml: 2 }}>Hello World !</Typography>
        </Paper>

        <Paper square={false} variant="outlined" />
        <Paper square={true} variant="elevation" elevation={1} />
        <Paper sx={{ backgroundColor: "primary.dark" }} elevation={3} />
        <Paper sx={{ backgroundColor: "primary.main" }} elevation={5} />
        <Paper sx={{ backgroundColor: "secondary.dark" }} elevation={7} />
        <Paper sx={{ backgroundColor: "error.main" }} elevation={9} />
        <Paper sx={{ backgroundColor: "success.main" }} elevation={11} />
        <Paper sx={{ backgroundColor: "info.light" }} elevation={13} />
        <Paper sx={{ backgroundColor: "text.dark" }} elevation={15} />
        <Paper sx={{ backgroundColor: "error.light" }} elevation={40} />
        <Paper sx={{ backgroundColor: "success.light" }} elevation={400} />
      </Box>
    </>
  );
}
