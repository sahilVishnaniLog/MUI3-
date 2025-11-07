import { useState, useEffect, useRef } from "react";
import { db, auth } from "./firebaseConfig";
import { signInWithPhoneNumber, RecaptchaVerifier } from "firebase/auth";
import { Box, TextField, Button, Typography } from "@mui/material";

// Set language code once
auth.languageCode = "en";
function generateRandom(digits) {
  const min = Math.pow(10, digits - 1);
  const max = Math.pow(10, digits) - 1;
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export default function FireBaseUI() {
  const recaptchaVerifierRef = useRef(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [user, setUser] = useState(null);
  const [phoneNumber, setPhoneNumber] = useState("");
  const [code, setCode] = useState("");
  const [recaptchaWidgetId, setRecaptchaWidgetId] = useState(null);
  const [name, setName] = useState("");
  const [userName, setUserName] = useState("");

  // Changed initial state to null
  const [confirmationResult, setConfirmationResult] = useState(null);

  useEffect(() => {
    // Create the verifier instance
    recaptchaVerifierRef.current = new RecaptchaVerifier(
      auth,
      "recaptcha-container", // The ID of the empty div
      {
        size: "normal",
        callback: (response) => {
          console.log("reCAPTCHA solved", response);
        },
        "expired-callback": () => {
          console.log("reCAPTCHA expired");
          if (recaptchaWidgetId) {
            window.grecaptcha.reset(recaptchaWidgetId);
          }
        },
      }
    );

    // Render the verifier
    recaptchaVerifierRef.current.render().then((widgetId) => {
      setRecaptchaWidgetId(widgetId);
    });

    // Cleanup
    return () => {
      if (recaptchaVerifierRef.current) {
        recaptchaVerifierRef.current.clear();
      }
    };
  }, [auth]); // FAULT 1 FIX: Removed recaptchaWidgetId

  // Send a verification code to the user phone
  async function onSignInSubmit() {
    setLoading(true);
    setError(null);
    const appVerifier = recaptchaVerifierRef.current;

    try {
      const result = await signInWithPhoneNumber(
        auth,
        phoneNumber,
        appVerifier
      );
      setConfirmationResult(result);
      console.log("SMS sent");
    } catch (err) {
      console.error("error in sending verification code", err.message);
      setError(err.message);
      if (recaptchaWidgetId) {
        // FAULT 3 FIX: Added 'window.'
        window.grecaptcha.reset(recaptchaWidgetId);
      }
    }
    setLoading(false);
  }

  // Signing in the user
  async function verifyCode() {
    setLoading(true);
    setError(null);
    if (!confirmationResult) {
      setError("Please send the code first.");
      setLoading(false);
      return;
    }

    try {
      const resultPN = await confirmationResult.confirm(code);
      const { user } = resultPN;
      console.log(user, "signed in Successfully ");
      setUser(user);
    } catch (error) {
      console.log(
        "User couldn't sign in. BAD verification code.",
        error.message
      );
      setError(error.message);
    }
    setLoading(false);
  }
  function handleUserName(e) {
    setName(e.target.value);

    const UserName = e.target.value + generateRandom(4);
    setUserName(UserName);
  }

  return (
    <Box
      sx={{
        p: 2,
        display: "flex",
        flexDirection: "column",
        gap: 2,
        maxWidth: "300px",
      }}
    >
      {/* Show phone input only if code hasn't been sent */}
      {!confirmationResult && (
        <>
          <TextField
            label="Enter your FullName"
            value={name}
            onChange={(e) => handleUserName(e)}
            placeholder="JaneDoe"
          />
          <TextField
            label="Phone Number"
            value={phoneNumber}
            onChange={(e) => setPhoneNumber(e.target.value)}
            placeholder="+1 123 456 7890"
          />

          {/* FAULT 2 FIX: A separate, empty div for reCAPTCHA */}
          <div id="recaptcha-container"></div>

          <Button
            variant="contained"
            onClick={onSignInSubmit}
            disabled={loading}
          >
            {loading ? "Sending..." : "Send Code"}
          </Button>
        </>
      )}

      {/* Show code input only AFTER code has been sent */}
      {confirmationResult && (
        <>
          <TextField
            label="Verification Code"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="123456"
          />

          {/* FAULT 4 FIX: Added the "Verify Code" button */}
          <Button variant="contained" onClick={verifyCode} disabled={loading}>
            {loading ? "Verifying..." : "Verify Code"}
          </Button>
        </>
      )}

      {/* Show errors or success message */}
      {error && <Typography color="error">{error}</Typography>}
      {user && <Typography color="green">Signed in as: {userName}</Typography>}
    </Box>
  );
}
