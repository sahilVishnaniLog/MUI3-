import { Stack, ToggleButtonGroup, ToggleButton } from "@mui/material";
import FormatBoldIcon from "@mui/icons-material/FormatBold";
import FormatItalicIcon from "@mui/icons-material/FormatItalic";
import FormatUnderlinedIcon from "@mui/icons-material/FormatUnderlined";
import { useState } from "react";
export default function Toggle() {
  const [format, setFormat] = useState([]);
  const handleFormatChange = (_event, newFormat) => {
    setFormat(newFormat);
    console.log(newFormat, format);
  };

  return (
    <Stack direction="row">
      <ToggleButton> sign In </ToggleButton>
      <ToggleButtonGroup value={format} onChange={handleFormatChange}>
        //unlike normal onChange event listener , here it takes 2-parameters and
        format is its standard struc
        <ToggleButton value="bold" aria-label="bold">
          <FormatBoldIcon />
        </ToggleButton>
        <ToggleButton value="italic" aria-label="italic">
          <FormatItalicIcon />
        </ToggleButton>
        <ToggleButton value="underlined" aria-label="underlined">
          <FormatUnderlinedIcon />
        </ToggleButton>
      </ToggleButtonGroup>
    </Stack>
  );
}
