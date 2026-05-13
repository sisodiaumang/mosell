import axios from "axios";

export default function useSocialLogin() {
  // called after Google gives credential to frontend
  const handleGoogleSuccess = async (googleRes) => {
    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/google",
        { credential: googleRes.credential },
        { withCredentials: true }
      );
      // server returns { token, user } (or whatever you design)
      const token = res.data.token;
      if (token) localStorage.setItem("token", token);
      // optionally redirect to app main
      window.location.href = "/";
    } catch (err) {
      console.error("Google login error:", err);
    }
  };

  const handleGoogleError = () => {
    console.error("Google sign-in failed");
  };

  // For FB and LinkedIn we redirect to backend endpoints which handle the flow
  const handleFacebookLogin = () => {
    // backend will redirect to FB and back to frontend callback with token param
    window.location.href = "http://localhost:5000/api/auth/facebook";
  };

  const handleLinkedInLogin = () => {
    window.location.href = "http://localhost:5000/api/auth/linkedin";
  };

  // For flows that redirect back with ?token=..., use a callback page (see below)
  return {
    handleGoogleSuccess,
    handleGoogleError,
    handleFacebookLogin,
    handleLinkedInLogin,
  };
}
