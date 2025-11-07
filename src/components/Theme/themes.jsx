import { createTheme, colors, Box, ThemeProvider, Button } from "@mui/material";
import { styled } from "@mui/material/styles";

const NewButton = styled(Button)(() => ({
  heigth: "250px",
  width: "250px",
  bgcolor: theme.status.danger,
}));
const theme = createTheme({
  status: {
    danger: "#e53e3e",
  },
  palette: {
    secondary: {
      main: colors.deepPurple[500],
    },
    primary: {
      main: colors.indigo[400],
    },
  },
});

export default function Themes({}) {
  return (
    <>
      {" "}
      <ThemeProvider theme={theme}>
        <Box
          bgcolor="primary.dark"
          color="primary.contrastText"
          width={"100px"}
          height="100px"
        >
          /*Themes are mounted */
        </Box>
      </ThemeProvider>
    </>
  );
}
