import {
  Box,
  Card,
  CardContent,
  CardActions,
  CardMedia,
  Typography,
  Button,
  CardActionArea,
} from "@mui/material";
export default function Cards() {
  return (
    <>
      <Card sx={{ width: 300, justifyContent: "start", position: "relative" }}>
        <CardActionArea
          target="_blank"
          href="https://google.com"
          sx={{ zIndex: 1 }}
        >
          <CardMedia
            component="img"
            height="140"
            width="100%"
            image="https://images.unsplash.com/photo-1760386366151-24dc4ecacd31?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170"
          />
          <CardContent>
            <Typography component="h5" variant="h5">
              Card title
            </Typography>
            <Typography
              sx={{
                alignSelf: "start",
                justifyself: "start",
                fontSize: "0.6rem",
              }}
            >
              Card's context will live here.
            </Typography>
          </CardContent>

          <CardActions sx={{ position: "relative", zIndex: 2 }}>
            <Button variant="contained"> Button1</Button>
            <Button variant="contained"> Button2</Button>
          </CardActions>
        </CardActionArea>
      </Card>
    </>
  );
}
