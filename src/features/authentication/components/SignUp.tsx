import { useState } from "react";
import { useGoogleSignIn } from "../hooks/useGoogleSignIn";
import { useGoogleGetSignInResult } from "../hooks/useGoogleGetSignInResult";
import { useScrollToTop } from "../../../hooks/useScrollToTop";
import { useGuestSignIn } from "../hooks/useGuestSignIn";
import AuthScreen from "./AuthScreen";
import { useSignUpEmailPassword } from "../hooks/useSignUpEmailAndPassword";

export default function SignUp() {
  const [authenticating, setAuthenticating] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  useScrollToTop();
  const { googleSignIn } = useGoogleSignIn(setAuthenticating, setErrorMessage);
  useGoogleGetSignInResult(setAuthenticating);
  const { passwordErrorMessage, signUpEmailPassword } =
    useSignUpEmailPassword(setAuthenticating);
  const { guestLoginClick, guestErrorMessage } =
    useGuestSignIn(setAuthenticating);
  return (
    <AuthScreen
      signup
      busy={authenticating}
      error={errorMessage || guestErrorMessage || passwordErrorMessage}
      onSubmit={(values) => {
        setErrorMessage("");
        void signUpEmailPassword(values);
      }}
      onGuest={() => {
        setErrorMessage("");
        guestLoginClick();
      }}
      onGoogle={() => {
        setErrorMessage("");
        void googleSignIn();
      }}
    />
  );
}
