import React from "react";
import useMediaQuery from "@mui/material/useMediaQuery";

export default function useMediaQueries() {
  const matches = useMediaQuery("(min-width: 600px)");

  return <span> {`(min-width: 600px) matches: ${matches} `} </span>;
}
