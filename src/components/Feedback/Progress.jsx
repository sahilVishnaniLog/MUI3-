import { CircularProgress, Stack } from "@mui/material";
import { useState, useEffect } from "react";

export default function Progresses() {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prevProgress) =>
        prevProgress >= 100 ? 0 : prevProgress + 10
      );
    }, 800);
    return () => {
      clearInterval(timer);
    };
  }, []); // will only run during the first render

  return (
    <>
      {" "}
      <CircularProgress
        enableTrackSlot
        variant="determinate"
        color="error"
        value={100}
      />
      <CircularProgress enableTrackSlot size="90px" />
      <CircularProgress size="30px" color="success" />
      <CircularProgress size={30} variant="determinate" value={progress} />
      <Stack direction="row" spacing={2}></Stack>
    </>
  );
}
