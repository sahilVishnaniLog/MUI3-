import { useEffect, useState } from "react";
import { db } from "./firebaseConfig";
import {
  collection,
  getDocs,
  addDoc,
  serverTimestamp,
} from "firebase/firestore";

import {
  Box,
  Chip,
  Alert,
  TextField,
  Button,
  CircularProgress,
  Typography,
} from "@mui/material";

export default function FireStores2() {
  const [tags, setTags] = useState([]);
  const [selected, setSelected] = useState([]);
  const [loading, setLoading] = useState(true);
  const [name, setName] = useState({ userName: "", EmployeeId: " " });
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false); //  save status when the  the post request is successful
  const [active, setActive] = useState(true);

  // fetch data from the firestore database
  useEffect(() => {
    getDocs(collection(db, "tags"))
      .then((snap) => {
        setTags(snap.docs.map((doc) => ({ id: doc.id, ...doc.data() })));
      })
      .catch((err) => setError("Failed to load tags"))
      .finally(() => setLoading(false));
  }, []);

  function handleName(e) {
    const newObject = {
      EmployeeId: "",
      userName: e.target.value,
    };
    setName(newObject);
  }
  function handleEmployeeId(e) {
    const newObject = {
      userName: name.userName,
      EmployeeId: e.target.value,
    };
    setName(newObject);
  }
  function handleSave() {}

  //
  const toggleTag = (tag) => {
    setSelected((prev) =>
      prev.find((t) => t.id === tag.id)
        ? prev.filter((t) => t.id !== tag.id)
        : [...prev, tag]
    );
  };

  //Post data to the firstore database
  const PostTags = async (personName, tagIds) => {
    await addDoc(collection(db, "contributions"), {
      personName: "Harry",
      tagIds: ["1", "2", "3"],
    });
  };

  return (
    <Box
      display="flex"
      flexDirection="column"
      maxWidth="500px"
      mx="auto"
      gap={2}
    >
      <TextField
        placeholder="Enter your Username"
        onChange={handleName}
        label="UserName"
        value={name.name}
      />

      <TextField
        value={name.EmployeeId}
        placeholder="Enter your Employee Id"
        onChange={handleEmployeeId}
        label="Employee Id"
      />
      <Box>
        {" "}
        {/*  tags are the return from the getDocs reuest (mae inside the useEffect above */}
        {tags.map((tag) => (
          <Chip
            key="tag.id"
            s
            onClick={() => toggleTag(tag)}
            color={active ? tag.color : "default"}
            label={
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "left",
                }}
              >
                <Typography sx={{ fontSize: "1rem", fontWeight: 700 }}>
                  {tag.name}{" "}
                </Typography>
                <Typography
                  sx={{ fontSize: "0.8rem", fontWeight: 500 }}
                ></Typography>
              </Box>
            }
          />
        ))}
      </Box>
      <Button onClick={handleSave} disabled={saving} variant="contained">
        {saving ? "saving..." : "Save"}
      </Button>
    </Box>
  );
}
