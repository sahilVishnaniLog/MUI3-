import { app } from "./firebaseConfig";
import { getAuth } from "firebase/auth";

import { getFirestore } from "firebase/firestore";

import {
  Container,
  Paper,
  Typography,
  Box,
  Switch,
  Button,
  TextField,
  Divider,
} from "@mui/material";

import { Google as GoogleIcon, Phone as PhoneIcon } from "@mui/icons-material";
import { FcGoogle } from "react-icons/fc";
import { useState, useEffect } from "react";

const db = getFirestore(app);
const auth = getAuth(app);
const modalStyle = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: { xs: "90%", sm: "400px", md: "500px" },
  bgcolor: "background.paper",
  border: "2px solid #000",
  boxShadow: 24,
  p: 4,
};
export default function Auth(auth) {
  const [isLogin, setLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [isTrue, setIsTrue] = useState(true);
  const handleAuthAction = async (e) => {
    e.preventDefault();
  };
  const handleGoogleLogin = (e) => {
    e.preventDefault();
  };
  const handlePhoneLogin = (e) => {
    e.preventDefault();
  };

  return (
    <Container
      maxWidth="lg"
      sx={{ display: "flex", justifyContent: "center" }}
      s
    >
      <Paper
        elevation={2}
        sx={{
          mt: 8,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          padding: 4,
          borderRadius: 2,
          width: { md: 400, sx: "100%" },
          height: { md: 580, sx: "auto" },
          overflow: "auto",
          gap: 3,
        }}
      >
        <Typography component="h1" variant="h5">
          {" "}
          {isLogin ? "Log in" : "Sign Up"}{" "}
        </Typography>
        <Box
          component="form"
          onSubmit={handleAuthAction}
          noValidate
          gap={3}
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: 3,
            mt: 1,
            width: "80%",
          }}
        >
          <TextField
            label="Email"
            type="email"
            placeholder="sahilvishnani25@gmail.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          >
            {" "}
          </TextField>
          <TextField
            label="Password"
            type="password"
            placeholder="***********"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          >
            {" "}
          </TextField>
          <Button variant="contained" type="submit" color="success">
            {" "}
            {isLogin ? "Sign In" : "Sign Up"}{" "}
          </Button>

          <Divider>or</Divider>

          <Button
            variant="contained"
            startIcon={<FcGoogle />}
            sx={{ bgcolor: "gray" }}
            onClick={isTrue ? handleGoogleLogin : SignUp}
          >
            Sign in with Google
          </Button>
          <Button variant="outlined" startIcon={<PhoneIcon />}>
            {" "}
            Sign in with Phone No.{" "}
          </Button>

          <Typography>
            New User ?{" "}
            <Button variant="text" onClick={() => setLogin(false)}>
              {" "}
              Create an Account{" "}
            </Button>
          </Typography>
        </Box>
      </Paper>
    </Container>
  );
}
