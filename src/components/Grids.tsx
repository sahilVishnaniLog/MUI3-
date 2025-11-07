import { Grid, Box, Paper } from "@mui/material";
export default function Grids() {
  return (
    <>
      <Grid container my={4} direction="row">
        <Grid item size={{ xs: 6, md: 8 }}>
          <Box bgcolor="primary.main" sx={{ p: 2, m: 2 }}>
            item1
          </Box>
        </Grid>
        <Grid item size={{ xs: 6, md: 12 }}>
          <Box bgcolor="primary.main" sx={{ p: 2, m: 2 }}>
            {" "}
            item2
          </Box>
        </Grid>
        <Grid item>
          <Box bgcolor="primary.main" sx={{ p: 2, m: 2 }}>
            {" "}
            item3{" "}
          </Box>
        </Grid>
        <Grid item>
          <Box bgcolor="primary.main" sx={{ p: 2, m: 2 }}>
            {" "}
            item4{" "}
          </Box>
        </Grid>
      </Grid>
    </>
  );
}
