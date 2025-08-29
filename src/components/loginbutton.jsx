import { GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { auth } from "./assets/lib/firebase"; // adjust path if needed

const provider = new GoogleAuthProvider();

function SignInButton() {
  const handleGoogleSignIn = async () => {
    try {
      const result = await signInWithPopup(auth, provider);
      console.log("Signed in:", result.user);
    } catch (err) {
      console.error("Google sign-in error:", err.message);
      alert(err.message);
    }
  };

  return (
    <button onClick={handleGoogleSignIn}>
      Sign in with Google
    </button>
  );
}

export default SignInButton;
