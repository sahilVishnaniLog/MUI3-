import { auth, db } from "./firebaseConfig";
import { useState, useEffect } from "react";
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  signOut,
} from "firebase/auth";
import { getDoc, getDocs, setDoc } from "firebase/firestore";
import {
  Typography,
  Box,
  Button,
  TextField,
  Alert,
  CircularProgress,
} from "@mui/material";
function handleEmailAndPasswordLogin() {
  try {
    signInWithEmailAndPassword(auth, email, password);
  } catch (error) {
    console.log("serverFailure", error.message);
  }
}
async function handleSignUp(email, password, extraInfo = {}) {
  try {
    const userCredential = await createUserWithEmailAndPassword(
      auth,
      email,
      password
    );
    const user = userCredential.user;

    const userDoc = {
      uid: user.uid,
      email: user.email,
      displayName: user.displayName ?? extraInfo.displayName ?? "",
      photoURL: user.photoURL ?? extraInfo.photoURL ?? "",
      createdAt: new Date(),
      role: extraInfo.role ?? " ",
      phone: extraInfo.phone ?? "",
    };
    //writing it to the firestore document Id = uid ;
    await setDoc(doc(db, "users", user.uid), userDoc);

    console.log("user createdd and saved to Firestore", user.uid);
    return user;
  } catch (err) {
    console.log("SignUp error", err.message);
    throw err;
  }
}

function handleGoogleLogin() {}
export default function FirebaseFirestore() {
  const [signIn, setSignIn] = useState(true);
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const [userName, setUserName] = useState("");
  const [region, setRegion] = useState("");

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        maxWidth: "400px",
        gap: 2,
      }}
    >
      <TextField
        placeholder="sahilvishnani25@gmail.com"
        label="Email"
        onChange={(e) => setEmail(e.target.value)}
      />
      <TextField
        type="password"
        placeholder="*********"
        label="Password"
        onChange={(e) => setPassword(e.target.value)}
      />
      <TextField
        placeholder="sahilvishnani25@gmail."
        label="Email"
        onChange={(e) => setEmail(e.target.value)}
      />
      <TextField
        type="password"
        placeholder="*********"
        label="Password"
        onChange={(e) => setPassword(e.target.value)}
      />
      <Button variant="contained" onSubmit={handleSignUp}>
        {" "}
        {signIn ? "Sign In" : "Sign Up "}
      </Button>
    </Box>
  );
}
