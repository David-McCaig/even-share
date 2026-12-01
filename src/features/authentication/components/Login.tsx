import { useState } from "react";
import { useGoogleSignIn } from "../hooks/useGoogleSignIn";
import { useGoogleGetSignInResult } from "../hooks/useGoogleGetSignInResult";
import { useScrollToTop } from "../../../hooks/useScrollToTop";
import { useGuestSignIn } from "../hooks/useGuestSignIn";
import AuthScreen from "./AuthScreen";
import { useSignInEmailPassword } from "../hooks/useSignInEmailPassword";

export default function Login() {
  const [authenticating, setAuthenticating] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  useScrollToTop();
  const { googleSignIn } = useGoogleSignIn(setAuthenticating, setErrorMessage);
  useGoogleGetSignInResult(setAuthenticating);
  const { passwordErrorMessage, signInWithEmailPassword } =
    useSignInEmailPassword(setAuthenticating);
  const { guestLoginClick, guestErrorMessage } =
    useGuestSignIn(setAuthenticating);
  return (
    <AuthScreen
      busy={authenticating}
      error={errorMessage || guestErrorMessage || passwordErrorMessage}
      onSubmit={(values) => {
        setErrorMessage("");
        void signInWithEmailPassword(values);
      }}
      onGoogle={() => {
        setErrorMessage("");
        void googleSignIn();
      }}
      onGuest={guestLoginClick}
    />
  );
}
