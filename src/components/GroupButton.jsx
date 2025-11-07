import { Stack, Button, ButtonGroup } from "@mui/material";

export default function GroupButton() {
  return (
    <>
      <Stack direction="column" sx={{ width: "25%" }}>
        <Button variant="contained"> Left </Button>
        <Button variant="contained"> Center</Button>
        <Button variant="contained"> Right </Button>
      </Stack>
      <ButtonGroup
        variant="outlined"
        size="small"
        color="secondary"
        orientation="vertical"
        aria-label="alignment button group"
      >
        <Button onClick={() => alert("Left clicked")}> Left </Button>
        <Button> Center</Button>
        <Button> Right </Button>
      </ButtonGroup>
    </>
  );
}
