import { useState } from "react";
import { Rating, Box } from "@mui/material";

const labels: { [index: number]: string } = {
  0: "no rated",
  0.5: "Useless",
  1: "Useless+",
  1.5: "Poor",
  2: "Poor+",
  2.5: "Ok",
  3: "Ok+",
  3.5: "Good",
  4: "Good+",
  4.5: "Excellent",
  5: "Excellent+",
};

export default function HoverRating() {
  const [value, setValue] = useState<number | null>(1.5);
  const [hover, setHover] = useState<number>(-1);

  return (
    <>
      <Box>
        <Rating
          name="hover-feedback"
          value={value}
          precision={0.5}
          getLabelText={(val: number) => `${val} Star, ${labels[val]}`}
          onChange={(event, newValue) => {
            setValue(newValue);
          }}
          onChangeActive={(event, newHover) => {
            setHover(newHover);
          }}
        />
        {value !== null && <Box>{labels[hover !== -1 ? hover : value]}</Box>}
      </Box>
    </>
  );
}
