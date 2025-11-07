import { Box } from "@mui/material";
import Auth from "./components/Auth/Auth.jsx";
export default function App4() {
  return (
    <Box
      sx={{
        position: "relative", // 1. Required for the pseudo-element
        minHeight: "100vh",
        width: "100%",
        overflow: "hidden",
        display: "flex",
        displayDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        // 2. Good practice to contain the blur

        // 3. Create the blurred background layer
        "&::before": {
          content: '""',
          position: "absolute",
          zIndex: -1, // 4. Puts the layer *behind* your content
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,

          // 5. Move all background styles here
          backgroundImage:
            "url(https://images.unsplash.com/photo-1760386366151-24dc4ecacd31?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170)",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          backgroundAttachment: "fixed",

          // 6. Apply the blur ONLY to this layer
          filter: "blur(10px)",
        },
      }}
    >
      <Auth />
    </Box>
  );
}
