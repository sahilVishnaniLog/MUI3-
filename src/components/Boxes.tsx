import { Box, Stack, Divider } from "@mui/material";
import { styled, ThemeProvider } from "@mui/material/styles";

export default function Boxes() {
  return (
    <>
      <Box>
        {" "}
        <Stack
          direction="row"
          spacing={2}
          divider={<Divider orientation="vertical" flexItem />}
        >
          <h1>first box</h1>
          <h2> second Box </h2>
          <h3> third Box</h3>
        </Stack>
      </Box>
      <ThemeProvider
        theme={{
          palette: {
            primary: { main: "burlywood" },
          },
        }}
      >
        <Box
          sx={{
            p: 2,
            border: "2px dashed gray",
            m: 3,
            bgcolor: "primary.main",
          }}
          color="primary"
          component="span"
        >
          this box will render in span
        </Box>
        <Box sx={{ p: 2, border: "2px dashed gray", m: 3 }} component="section">
          this box will render in select
        </Box>
      </ThemeProvider>
    </>
  );
}
