import React from "react";

// it is used with the the fetch ( api calls) since they will take time to load and
import { Skeleton, Stack, Grid, Box, Typography } from "@mui/material";
import PropTypes from "prop-types";
export default function Skeletons() {
  return (
    <>
      <Stack spacing={1}>
        <Skeleton variant="text" animation="wave" sx={{ fontSize: "3rem" }} />
        <Skeleton
          variant="circular"
          sx={{ fontSize: "3rem", width: "3rem", height: "3rem" }}
        />
        <Skeleton
          variant="rectangular"
          width="210px"
          height="100px"
          sx={{ fontSize: "3rem" }}
        />
        <Skeleton variant="rounded" sx={{ fontSize: "3rem" }} />
      </Stack>
      <Grid containter wrap="nowrap"></Grid>
    </>
  );
}
