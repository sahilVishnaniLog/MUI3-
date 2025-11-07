import * as React from "react";
import { styled } from "@mui/material/styles";
import Box from "@mui/material/Box";
import Paper from "@mui/material/Paper";
import Grid from "@mui/material/Grid";
import Divider from "@mui/material/Divider";

const Item = styled(Paper)(({ theme }) => ({
  // used to visualize the grid
  backgroundColor: "#b6323285",
  ...theme.typography.body2,
  padding: theme.spacing(1),
  textAlign: "center",
  color: (theme.vars ?? theme).palette.text.secondary,
  ...theme.applyStyles("dark", {
    backgroundColor: "#1A2027",
  }),
}));

export default function Grids() {
  return (
    <>
      <Box sx={{ flexGrow: 1 }}>
        <Grid container spacing={1}>
          <Grid size={8}>
            {" "}
            <Item> size = 8 </Item>
          </Grid>

          <Grid size={2}>
            <Item> size = 2 </Item>
          </Grid>

          <Grid size={3}>
            <Item> size = 3 </Item>
          </Grid>
          <Grid size={10}>
            <Item> size = 10 </Item>
          </Grid>
        </Grid>
        <Grid container spacing={5}>
          <Grid size={6}>
            <Item> size = 6 </Item>
          </Grid>
          <Grid size={6}>
            <Item> size = 6 </Item>
          </Grid>
          <Grid size={6}>
            <Item> size = 6 </Item>
          </Grid>
          <Grid size={6}>
            <Item> size = 6 </Item>
          </Grid>
        </Grid>
        <Divider />
        <Grid container rowSpacing={ } columnSpacing={2}>
          <Grid size={{ sm: 12, md: 6, lg: 4, xs: 12 }}>
            <Item> size = sm : 12 , md : 6 , lg: 4 </Item>
          </Grid>
          <Grid size={{ sm: 12, md: 6, lg: 4 }}>
            <Item> size = sm : 12 , md : 6 , lg: 4 </Item>
          </Grid>
          <Grid size={{ sm: 12, md: 6, lg: 4 }}>
            <Item> size = sm : 12 , md : 6 , lg: 4 </Item>
          </Grid>
          <Grid size={{ sm: 12, md: 6, lg: 4 }}>
            <Item> size = sm : 12 , md : 6 , lg: 4 </Item>
          </Grid>
        </Grid>
      </Box>
    </>
  );
}
