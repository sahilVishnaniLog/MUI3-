import { Tab, Stack, Tabs } from "@mui/material";
import * as React from "react";
import PropsTypes from "prop-types ";

export default function Tabs() {
  return (
    <>
      <Stack>
        <div>
          {" "}
          <Tab label="Tab 1" selected variant="fullWidth" color="secondary" />
          <Tab label="Tab 2" />
          <Tab label="Tab 3" />
        </div>
        <div>
          {" "}
          <Tab label="Tab 1" />
          <Tab label="Tab 2" />
          <Tab label="Tab 3" />
        </div>
      </Stack>
    </>
  );
}
