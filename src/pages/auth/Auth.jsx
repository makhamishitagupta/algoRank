import {auth, googleProvider} from "../../config/firebase";
import { signInWithPopup } from "firebase/auth";
import { useNavigate } from "react-router-dom";  // 👈 import navigate

import "./Auth.css";
import { FcGoogle } from "react-icons/fc";

const Login = () => {
  const handleGoogleSignIn = () => {
    alert("Google Sign-In clicked! (Integrate Firebase/Auth here)");
  };
  const navigate = useNavigate(); // 👈 initialize navigate

  const signinWithGoogle = async () => {
      try {
        await signInWithPopup(auth, googleProvider);
        navigate("/"); // 👈 redirect to Dashboard
      } catch (error) {
        console.error("Error signing in:", error);
        alert("Error signing in. Check console for details.");
      }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h2>Welcome Back</h2>
        <p>Sign in to continue</p>
        <button className="google-btn" onClick={signinWithGoogle}>
          <FcGoogle className="google-icon" />
          Sign in with Google
        </button>
      </div>
    </div>
  );
};

export default Login;