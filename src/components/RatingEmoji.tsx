import { Rating, Box } from "@mui/material";
import { IconContainerProps } from "@mui/material/Rating"; // targets each star element in the rating component

import { styled } from "@mui/material/styles";
import React from "react";
import SentimentVeryDissatisfiedIcon from "@mui/icons-material/SentimentVeryDissatisfied";
import SentimentDissatisfiedIcon from "@mui/icons-material/SentimentDissatisfied";
import SentimentSatisfiedIcon from "@mui/icons-material/SentimentSatisfied";
import SentimentSatisfiedAltIcon from "@mui/icons-material/SentimentSatisfiedAlt";
import SentimentVerySatisfiedIcon from "@mui/icons-material/SentimentVerySatisfied";

const StyledRating = styled(Rating)(({ theme }) => ({
  "& .MuiRating-iconEmpty .MuiSvgIcon-root": {
    color: theme.palette.action.disabled,
  },
}));
const customIcons: {
  [key: string]: { icon: React.ReactElement<unknown>; label: string };
} = {
  1: {
    icon: <SentimentVeryDissatisfiedIcon color="error" />,
    label: "Very Dissatisfied",
  },
  2: {
    icon: <SentimentDissatisfiedIcon color="error" />,
    label: "Dissatisfied",
  },
  3: {
    icon: <SentimentSatisfiedIcon color="warning" />,
    label: "Neutral",
  },
  4: {
    icon: <SentimentSatisfiedAltIcon color="success" />,
    label: "Satisfied",
  },
  5: {
    icon: <SentimentVerySatisfiedIcon color="success" />,
    label: "Very Satisfied",
  },
};
function IconContainer(props: IconContainerProps) {
  const { value, ...other } = props;
  return <span {...other}> {customIcons[value].icon} </span>;
}
export default function RatingEmoji() {
  const [value, setValue] = React.useState<number | null>(2);
  const [hover, setHover] = React.useState<number>(-1);

  return (
    <Box>
      <StyledRating
        slots={{ icon: IconContainer }}
        getLabelText={(value: number) =>
          `${value} , ${customIcons[value].label} `
        }
        highlightSelectedOnly
        onChange={(event, newValue) => setValue(newValue)}
        onChangeActive={(
          event: React.SyntheticEvent,
          newHover: number | null
        ) => setHover(newHover ?? -1)}
      />
      <Box>
        {value !== null && (
          <Box> {customIcons[hover !== -1 ? hover : value].label} </Box>
        )}
      </Box>
    </Box>
  );
}
