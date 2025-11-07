import { Box, Link } from "@mui/material";

export default function Links() {
  const preventDefault = (event) => event.preventDefault();
  return (
    <>
      <Box
        sx={{
          typography: "body1",
          "&> : not(style) ": {
            ml: 2,
          },
        }}
        onClick={preventDefault}
      >
        <Link
          component="button"
          onClick={() => {
            alert("I'am a button");
          }}
          sx={{ textDecoration: "none" }}
        >
          {" "}
          Home{" "}
        </Link>
        <Link href="#" underline="none" color="inherit">
          {" "}
          About{" "}
        </Link>
        <Link
          href="#"
          target="_blank"
          rel="noopener noreferrer"
          variant="body2"
        >
          {" "}
          Blog{" "}
        </Link>
      </Box>
    </>
  );
}
