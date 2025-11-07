// NOTE :
// for group of switches use SwitchGroup
// use is similar to that for checkbox
import { FormControlLabel, Switch } from "@mui/material";
import { useState } from "react";
export default function Switches() {
  const [checked, setChecked] = useState(true);
  return (
    <>
      <FormControlLabel
        label={!checked ? "Dark Mode" : "Light Mode"}
        control={
          <Switch
            size="large"
            color="secondary"
            variant="outlined"
            checked={checked}
            onChange={(event) => setChecked(event.target.checked)}
          />
        }
      />
    </>
  );
}
