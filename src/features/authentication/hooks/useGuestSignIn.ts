import { useSignInEmailPassword } from "./useSignInEmailPassword";

export function useGuestSignIn(
  setAuthenticating: React.Dispatch<React.SetStateAction<boolean>>,
) {
  const { passwordErrorMessage, signInWithEmailPassword } =
    useSignInEmailPassword(setAuthenticating);
  const guestLoginClick = () => {
    const guestCredentials = {
      email: "steve@gmail.com",
      password: "gKwJkvn7WYDuyxi",
    };
    signInWithEmailPassword(guestCredentials);
  };

  return { guestLoginClick, guestErrorMessage: passwordErrorMessage };
}
