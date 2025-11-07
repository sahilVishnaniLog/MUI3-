import {
  ImageList,
  ImageListItem,
  Autocomplete,
  TextField,
  Box,
  Theme,
  useMediaQuery,
  Typography,
} from "@mui/material";
import { styled } from "@mui/material/styles";
import { useState, useEffect } from "react";
import axios from "axios";

const PossibleQuery = [
  "cats",
  "dogs",
  "cars",
  "bikes",
  "books",
  "games",
  "landscapes",
  "food",
  "animals",
  "nature",
];

//custom selectable image item(ImageListItem) 
const CustomImageListItem = styled('div', { shouldForwardProp: (prop) => prop !=='selected' , }) < { selected : boolean } > (( theme, selected } ) => ( { 
  position: 'relative' , 
  crusor: 'pointer' , 
  borderRadius : theme.shape.borderRadius, 
  overflow: 'hidden' , 
  transition : 'all 0.2s ease-in-out' , 
  outline: 'none' , 
  
}))

}
export default function ImageLists() {
  const [images, setImages] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("cats");
  const [inputValue, setInputValue] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    const fetchImages = async () => {
      // It's better to use environment variables for URLs

      try {
        const response = await axios.get(
          import.meta.env.VITE_FIREBASE_FUNCTION_URL,
          {
            signal: controller.signal,
            params: {
              query: query,
              per_page: 12,
              orientation: "landscape",
            },
          }
        );
        setImages(response.data.results || []);
      } catch (err) {
        if (err.name !== "CanceledError") {
          const errMsg =
            err.response?.data?.error || err.message || "Networ error";
          setError("Error fetching data from function");
          console.error("API Error:", err);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchImages();

    return () => controller.abort();
  }, [query]);

  if (loading) return <p>Loading images...</p>;
  if (error) return <p>{error}</p>;

  return (
    <Box sx={{ p: 2, maxWidth: 600, mx: "auto" }}>
      <Autocomplete
        freeSolo
        onKeyDown={(e) => e.key === "Enter" && setQuery(inputValue)}
        sx={{ width: 300 }}
        options={PossibleQuery}
        value={query} // the value of the input provided by typing
        onChange={(event) => setQuery(event.target.value || "cats")}
        onInputChange={(event, newInputValue) => setInputValue(newInputValue)}
        renderInput={(params) => <TextField {...params} label="search" />}
      />

      <ImageList sx={{ width: 500, height: 300 }} cols={2} rowHeight={"auto"}>
        {images.map((item) => (
          <ImageListItem key={item.id}>
            {" "}
            <img
              width="100%"
              height="100%"
              srcSet={`${item.urls.regular}?w=164&h=164&fit=crop&auto=format&dpr=2 2x`}
              src={`${item.urls.regular}?w=164&h=164&fit=crop&auto=format`}
              alt={item.alt_description}
              loading="lazy"
            />{" "}
          </ImageListItem>
        ))}
      </ImageList>
    </Box>
  );
}
