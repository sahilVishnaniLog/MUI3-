import Box from "@mui/material/Box";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";

function TransparentComponent() {
  return (
    <Box
      sx={{
        height: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        // This is the background that will be visible through the component
        backgroundImage: "url(https://source.unsplash.com/random/1600x900)",
        backgroundSize: "cover",
      }}
    >
      <Paper
        elevation={50}
        sx={{
          padding: 4,
          // Make the background a semi-transparent white
          backgroundColor: "rgba(255, 255, 255, .6)", // 70% opaque white
        }}
      >
        <Typography variant="h4">This is a transparent component</Typography>
        <Typography>You can see the background image through me!</Typography>
      </Paper>
    </Box>
  );
}

export default TransparentComponent;
