import { Rating, Stack, FormControlLabel } from "@mui/material";
import { useState } from "react";
import BookmarkIcon from "@mui/icons-material/Bookmark";
import BookmarkBorderIcon from "@mui/icons-material/BookmarkBorder";

const labels = {
  0.5: 'Useless',
  1: 'Useless+',
  1.5: 'Poor',
  2: 'Poor+',
  2.5: 'Ok',
  3: 'Ok+',
  3.5: 'Good',
  4: 'Good+',
  4.5: 'Excellent',
  5: 'Excellent+',
};
export default function Ratings() {
  const [value, setValue] = useState(2.7);
  return (
    <>
      <Stack direction="column" spacing={10}>
        <FormControlLabel
          labelPlacement="start"
          control={
            <Rating
              max={10}
              size="extra-large"
              precision={0.1}
              defaultValue={2.7}
              name="first-ratings"
              color="secondary"
              value={value}
              sx={{ fontSize: "3.5rem" }}
              onChange={(event) => setValue(event.target.value)}
              icon={<BookmarkIcon />}
              emptyIcon={<BookmarkBorderIcon />}
              highlightSelectedOnly
            />
          }
          label="Ratings"
          sx={{
            "& .MuiTypography-root": { fontSize: "3.5rem", color: "#FFD700" },
          }}
        />
      </Stack>
      <h1> {value} </h1>
    </>
  );
}
