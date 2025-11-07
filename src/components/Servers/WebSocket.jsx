import { useEffect, useState, useCallback, useRef } from "react";
import { CloudUpload as CloudUploadIcon } from "@mui/icons-material";
import {
  Container,
  Typography,
  Paper,
  Box,
  Button,
  TextField,
  LinearProgress,
  Alert,
  Card,
  CardMedia,
  CardActions,
} from "@mui/material";

const WS_URL = "ws://localhost:8080"; // server hosted at this url

export default function WebSocket() {
  const [ws, setWs] = useState(null);
  const [error, setError] = useState(true);
  const [uploading, setUploading] = useState(true);
  const [uploadedImage, setuploadedImage] = useState([]);
  const fileInputRef = useRef(); // state without rendering capabilities

  const [progress, setProgress] = useState(0); // for linear upload progress barh

  // connect to webSocket
  useEffect(() => {
    const socket = new WebSocket(WS_URL); //intiatializing the connection

    socket.onopen = () => {
      console.log("WebSocket connected");
      setWs(socket);
    };
    socket.onmessage = (event) => {
      try {
        if (typeof event.data === "string") {
          const message = JSON.parse(event.data);

          if (message.type === "uploaded") {
            setuploadedImage((prev) => [...prev, message.url]);
            setUploading(false);
          }
        } else console.warn("server is not sending proper json data");
      } catch (err) {
        console.error("Error in parsing data", err.msg);
      }
    };

    socket.onclose = () => {
      setWs(null);
      console.warn("Websocket connection is closed");
    };
    socket.onerror = (error) => {
      console.error("WebSocket error: ", error);
      setError("Server not establishing 101 switch connection");
    };

    return () => {
      console.log("WebSocket disconnected");
      socket.close();
    };
  }, []);

  // for progress bar on UI

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prvProgress) => {
        if (prvProgress > 100) {
          return 0;
        }
        const diff = Math.random() * 10; // generates any no betweenn [0,10)
        return prvProgress + diff;
      });
    }, 500);

    return () => clearInterval(timer);
  }, []);

  function handleRemoveImage(key) {
    const removedImage = uploadedImage[key];
    console.log(removedImage, "is been removed");

    setuploadedImage((prev) => prev.filter((img, index) => index !== key));
  }
  const handleFileUpload = useCallback(
    (e) => {
      const file = e.target.files[0];
      try {
        if (!file) {
          console.log("no file selected ");
          return;
        }

        if (!ws || ws.readyState !== WebSocket.OPEN) {
          setError("webSocket havent established connection yet");
          return;
        }
        if (!file.type.startsWith("image/")) {
          setError(file.type + "is not a valid image type");
          return;
        }
        setUploading(true);
        setError(null);

        const reader = new FileReader();
        reader.onload = () => {
          const based64data = reader.result;
          const payload = {
            type: "upload",
            fileName: file.name,
            fileType: file.type,
            data: based64data,
          };
          ws.send(JSON.stringify(payload)); // post the file to the server
        };
        reader.onerror = () => {
          console.error("Error in reading the uploading file");
          setError("Error in reading file ");
          setUploading(false);
        };
        reader.readAsDataURL(file);
      } catch (err) {
        console.error(err.message);
        setError(err.message);
        setUploading(false);
      }
    },
    [ws, setUploading, setError]
  );

  return (
    <Container
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        maxWidth: "500px",
        Width: "100%",
        gap: 3,
      }}
    >
      <Typography> Upload your jpeg here. </Typography>
      <Paper
        elevation="3"
        sx={{
          display: "flex",
          flexDirection: "column",
          border: "2px dashed black",
          p: 2,
          "&:hover": { border: "2px dashed blue", p: 3 },
          justifyContent: "center",
          alignItems: "center",
        }}
        role="button"
      >
        <CloudUploadIcon sx={{ fontSize: 48, color: "#666", mb: 2 }} />
        <Typography>
          {" "}
          Drag and drop the jpg here or click to upload.{" "}
        </Typography>
        <input
          type="file"
          accept="image/*"
          hidden
          ref={fileInputRef}
          onChange={handleFileUpload}
        />
      </Paper>
      {uploading && (
        <Box sx={{ width: "100%" }}>
          {" "}
          Uploading ...{" "}
          <LinearProgress variant="determinate" value={progress} />{" "}
        </Box>
      )}

      {error && (
        <Alert severity="error" onClose={setError((prev) => !prev)}>
          {" "}
          The image Cant be uploaded {error}{" "}
        </Alert>
      )}
      <Box
        sx={{ display: "flex", flexDirection: "row", gap: 3, flexWrap: "wrap" }}
      >
        {uploadedImage.map((url, index) => (
          <Card
            variant="outlined"
            key={index}
            sx={{ maxWidth: 250, width: 200, heigth: "auto" }}
          >
            <CardMedia component="img" image={url} alt="profile image" />
            <CardActions>
              <Button type="a" target="_blank" href={url} size="small">
                View
              </Button>
              <Button onClick={() => handleRemoveImage(index)}>Remove</Button>
            </CardActions>
          </Card>
        ))}{" "}
        ;
      </Box>
    </Container>
  );
}
