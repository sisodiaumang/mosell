// src/components/tlogin.jsx
import React, { useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import { useTheme } from "./ThemeContext";
import { FaFacebookF, FaGoogle, FaLinkedinIn } from "react-icons/fa";

export default function LoginPage() {
  const [isRightPanelActive, setIsRightPanelActive] = useState(false);
  const [showPassword, setShowPassword] = useState({
    signup: false,
    signin: false,
  });
  
  const { theme } = useTheme();
  const { signUp, signIn, signInWithOAuth } = useAuth();
  const navigate = useNavigate();

  // Form states
  const [loading, setLoading] = useState(false);
  const [signupForm, setSignupForm] = useState({
    username: "",
    email: "",
    password: "",
  });
  const [signinForm, setSigninForm] = useState({
    email: "",
    password: "",
  });

  const togglePassword = (type) => {
    setShowPassword((prev) => ({ ...prev, [type]: !prev[type] }));
  };

  const handleSignUpClick = () => setIsRightPanelActive(true);
  const handleSignInClick = () => setIsRightPanelActive(false);

  // ✅ SIGNUP HANDLER - Connected to Supabase
  const handleSignupSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    console.log("Signing up with:", signupForm.email);
    
    const { user, error } = await signUp(
      signupForm.email,
      signupForm.password,
      { full_name: signupForm.username }
    );
    
    setLoading(false);
    
    if (user) {
      console.log("Signup successful:", user);
      // User needs to verify email
    }
    
    if (error) {
      console.error("Signup error:", error);
    }
  };

  // ✅ SIGNIN HANDLER - Connected to Supabase
  const handleSigninSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    console.log("Signing in with:", signinForm.email);
    
    const { user, error } = await signIn(
      signinForm.email,
      signinForm.password
    );
    
    setLoading(false);
    
    if (user) {
      console.log("Signin successful:", user);
      navigate('/profile');
    }
    
    if (error) {
      console.error("Signin error:", error);
    }
  };

  // ✅ SOCIAL LOGIN HANDLER - Connected to Supabase
  const handleSocialLogin = async (provider) => {
    console.log("Social login with:", provider);
    await signInWithOAuth(provider);
  };

  return (
    <div className="flex-grow flex justify-center bg-white dark:bg-dark-blue items-center font-sans p-4">
      <div
        className="relative bg-white dark:bg-darker-blue rounded-2xl shadow-2xl overflow-hidden w-full max-w-3xl min-h-[480px]
                   text-dark-blue dark:text-light-background"
        style={{
          boxShadow:
            theme === "dark"
              ? "0 0 15px rgba(0,0,0,0.5)"
              : "0 0 15px rgba(17, 45, 78, 0.25)",
        }}
      >
        {/* ==================== SIGN UP PANEL ==================== */}
        <div
          className={`absolute top-0 h-full transition-all duration-700 ease-in-out left-0 w-1/2 opacity-0 z-10
                      ${isRightPanelActive ? "translate-x-full opacity-100 z-50" : ""}`}
        >
          <form
            onSubmit={handleSignupSubmit}
            className="bg-white dark:bg-darker-blue flex items-center justify-center flex-col px-12 h-full text-center"
          >
            <h1 className="font-bold text-3xl mb-2 text-dark-blue dark:text-light-background">
              Create Account
            </h1>
            
            {/* Social Login Buttons */}
            <div className="my-5 flex justify-center space-x-2">
              <button
                type="button"
                onClick={() => handleSocialLogin('facebook')}
                className="social-icon"
              >
                <FaFacebookF />
              </button>
              <button
                type="button"
                onClick={() => handleSocialLogin('google')}
                className="social-icon"
              >
                <FaGoogle />
              </button>
              <button
                type="button"
                onClick={() => handleSocialLogin('linkedin_oidc')}
                className="social-icon"
              >
                <FaLinkedinIn />
              </button>
            </div>
            
            <span className="text-sm text-gray-500 dark:text-light-blue-gray mb-2">
              or use your email for registration
            </span>
            
            {/* Username Input */}
            <input
              className="form-input"
              type="text"
              placeholder="Username"
              value={signupForm.username}
              onChange={(e) => setSignupForm({ ...signupForm, username: e.target.value })}
              required
            />
            
            {/* Email Input */}
            <input
              className="form-input"
              type="email"
              placeholder="Email"
              value={signupForm.email}
              onChange={(e) => setSignupForm({ ...signupForm, email: e.target.value })}
              required
            />
            
            {/* Password Input */}
            <div className="relative w-full">
              <input
                className="form-input pr-16"
                type={showPassword.signup ? "text" : "password"}
                placeholder="Password"
                value={signupForm.password}
                onChange={(e) => setSignupForm({ ...signupForm, password: e.target.value })}
                required
                minLength={6}
              />
              <button
                type="button"
                className="show-pass-btn"
                onClick={() => togglePassword("signup")}
              >
                {showPassword.signup ? "HIDE" : "SHOW"}
              </button>
            </div>
            
            {/* Submit Button */}
            <button
              type="submit"
              className="form-btn mt-4"
              disabled={loading}
            >
              {loading ? "Creating Account..." : "Sign Up"}
            </button>
          </form>
        </div>

        {/* ==================== SIGN IN PANEL ==================== */}
        <div
          className={`absolute top-0 h-full transition-all duration-700 ease-in-out left-0 w-1/2 z-20
                      ${isRightPanelActive ? "translate-x-full" : ""}`}
        >
          <form
            onSubmit={handleSigninSubmit}
            className="bg-white dark:bg-darker-blue flex items-center justify-center flex-col px-12 h-full text-center"
          >
            <h1 className="font-bold text-3xl mb-2 text-dark-blue dark:text-light-background">
              Sign in
            </h1>
            
            {/* Social Login Buttons */}
            <div className="my-5 flex justify-center space-x-2">
              <button
                type="button"
                onClick={() => handleSocialLogin('facebook')}
                className="social-icon"
              >
                <FaFacebookF />
              </button>
              <button
                type="button"
                onClick={() => handleSocialLogin('google')}
                className="social-icon"
              >
                <FaGoogle />
              </button>
              <button
                type="button"
                onClick={() => handleSocialLogin('linkedin_oidc')}
                className="social-icon"
              >
                <FaLinkedinIn />
              </button>
            </div>
            
            <span className="text-sm text-gray-500 dark:text-light-blue-gray mb-2">
              or use your account
            </span>
            
            {/* Email Input */}
            <input
              className="form-input"
              type="email"
              placeholder="Email"
              value={signinForm.email}
              onChange={(e) => setSigninForm({ ...signinForm, email: e.target.value })}
              required
            />
            
            {/* Password Input */}
            <div className="relative w-full">
              <input
                className="form-input pr-16"
                type={showPassword.signin ? "text" : "password"}
                placeholder="Password"
                value={signinForm.password}
                onChange={(e) => setSigninForm({ ...signinForm, password: e.target.value })}
                required
              />
              <button
                type="button"
                className="show-pass-btn"
                onClick={() => togglePassword("signin")}
              >
                {showPassword.signin ? "HIDE" : "SHOW"}
              </button>
            </div>
            
            <a
              href="#"
              className="text-sm no-underline my-4 text-gray-600 dark:text-light-blue-gray hover:text-medium-blue"
            >
              Forgot your password?
            </a>
            
            {/* Submit Button */}
            <button
              type="submit"
              className="form-btn"
              disabled={loading}
            >
              {loading ? "Signing In..." : "Sign In"}
            </button>
          </form>
        </div>

        {/* ==================== OVERLAY PANELS ==================== */}
        <div
          className={`absolute top-0 left-1/2 w-1/2 h-full overflow-hidden transition-transform duration-700 ease-in-out z-[100]
                      ${isRightPanelActive ? "-translate-x-full" : ""}`}
        >
          <div
            className={`bg-gradient-to-r from-medium-blue to-dark-blue text-white relative -left-full h-full w-[200%] transform transition-transform duration-700 ease-in-out
                        ${isRightPanelActive ? "translate-x-1/2" : "translate-x-0"}`}
          >
            {/* Overlay Left - Shows when Sign Up is active */}
            <div
              className={`absolute flex items-center justify-center flex-col px-10 text-center top-0 h-full w-1/2 transform transition-transform duration-700 ease-in-out
                          ${isRightPanelActive ? "translate-x-0" : "-translate-x-[20%]"}`}
            >
              <h1 className="font-bold text-3xl">Welcome Back!</h1>
              <p className="text-base font-thin leading-5 tracking-wide my-5">
                To keep connected, please login with your account info
              </p>
              <button
                type="button"
                className="form-btn ghost"
                onClick={handleSignInClick}
              >
                Sign In
              </button>
            </div>
            
            {/* Overlay Right - Shows when Sign In is active */}
            <div
              className={`absolute flex items-center justify-center flex-col px-10 text-center top-0 h-full w-1/2 transform transition-transform duration-700 ease-in-out right-0
                          ${isRightPanelActive ? "translate-x-[20%]" : "translate-x-0"}`}
            >
              <h1 className="font-bold text-3xl">Hello, Friend!</h1>
              <p className="text-base font-thin leading-5 tracking-wide my-5">
                Enter your details and start your journey with us
              </p>
              <button
                type="button"
                className="form-btn ghost"
                onClick={handleSignUpClick}
              >
                Sign Up
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}