import React from "react";
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Typography,
  Button,
  AccordionActions,
} from "@mui/material";
import { accordionClasses } from "@mui/material/Accordion";
import { accordionDetailsClasses } from "@mui/material/AccordionDetails";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
import KeyboardDoubleArrowDownIcon from "@mui/icons-material/KeyboardDoubleArrowDown";
import ArrowUpwardIcon from "@mui/icons-material/ArrowUpward";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import Fade from "@mui/material/Fade";
export default function Accordians() {
  const [expanded, setExpanded] = React.useState(false);

  const handleExpansion = () => {
    setExpanded((prevExpanded) => !prevExpanded);
  };
  return (
    <>
      <Accordion
        expanded={expanded}
        onChange={handleExpansion}
        slots={{ transition: Fade }}
        slotProps={{ transition: { timeout: 3000 } }}
        sx={[
          expanded
            ? {
                [`& .${accordionClasses.region}`]: {
                  height: "auto",
                },
                [`& .${accordionDetailsClasses.root}`]: {
                  display: "block",
                },
              }
            : {
                [`& .${accordionClasses.region}`]: {
                  height: "0",
                },
                [`& .${accordionDetailsClasses.root}`]: {
                  display: "none",
                },
              },
        ]}
      >
        <AccordionSummary expandIcon={<AccountCircleIcon />}>
          {" "}
          Accordion1-summary
          <AccordionActions></AccordionActions>
        </AccordionSummary>
        <AccordionDetails>
          <Typography> Accordion1-details </Typography>
          <AccordionActions>
            <Button> top inside accordion </Button>
          </AccordionActions>
        </AccordionDetails>
        <AccordionActions>
          <Button disabled type="submit" size="small">
            {" "}
            Share{" "}
          </Button>
        </AccordionActions>
      </Accordion>
    </>
  );
}
