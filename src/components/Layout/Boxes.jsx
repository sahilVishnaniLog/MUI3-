import React from "react";
import { Box } from "@mui/material";
import { ThemeProvider } from "@mui/material/styles";
export default function BoxSx() {
  return (
    <ThemeProvider
      theme={{
        palette: {
          primary: {
            main: "burlywood",
            dark: "green",
            light: "read",
          },
        },
      }}
    >
      <Box
        sx={{
          width: 100,
          height: 100,
          bgcolor: "primary.main",
          "&:hover": { bgcolor: "primary.dark" },
        }}
      />{" "}
    </ThemeProvider>
  );
}
