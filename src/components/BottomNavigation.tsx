import {
  BottomNavigation,
  BottomNavigationAction,
  Box,
  Paper,
} from "@mui/material";
import { Restore, Favorite, LocationOn } from "@mui/icons-material";
import { useState } from "react";
export default function BottomNavigations() {
  const [value, setValue] = useState<string | null>(null);
  return (
    <>
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          p: 2,
          m: 2,
          bgcolor: "primary.light",
          flexWrap: "wrap",
          maxWidth: "400px",
          gap: 1,
        }}
      >
        <Paper
          sx={{
            position: "fixed",
            bottom: 0,
            left: 40,
            right: 40,
            bgcolor: "primary.dark",
            width: "auto",
            height: "auto",
          }}
          elevation={3}
        >
          <BottomNavigation
            value={value}
            sx={{ bgcolor: "gray", zIndex: "1000" }}
            onChange={(event, newValue) => setValue(newValue)}
          >
            <BottomNavigationAction label="Recents" icon={<Restore />} />
            <BottomNavigationAction label="Favorites" icon={<Favorite />} />
            <BottomNavigationAction label="NearBy" icon={<LocationOn />} />
          </BottomNavigation>
        </Paper>
      </Box>
    </>
  );
}
