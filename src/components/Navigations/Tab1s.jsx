import { Tab, Tabs, Box } from "@mui/material";
import PropTypes from "prop-types";
import { useState } from "react";
export default function Tab1s() {
  const [value, setValue] = useState("one");

  return (
    <>
      <Box sx={{ width: "100%" }}>
        <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
          <Tabs
            value={value}
            onChange={(event, newValue) => setValue(newValue)}
          >
            <Tab
              label="Tab 1"
              value={"one"}
              selected
              variant="fullWidth"
              color="secondary"
            />{" "}
            <Tab label="Tab 2" value={"two"} />
            <Tab label="Tab 3" value={"three"} />{" "}
          </Tabs>
        </Box>
      </Box>
    </>
  );
}
