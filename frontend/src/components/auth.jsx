import React, { useState } from "react";
import { motion } from "framer-motion";
import { FaEye, FaEyeSlash, FaGoogle, FaFacebookF, FaLinkedinIn } from "react-icons/fa";
import { useAuth } from "../contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import { useTheme } from "./ThemeContext";

const Marginer = ({ margin }) => (
  <div style={{ marginTop: margin, marginBottom: margin }} />
);

const PasswordInput = ({ placeholder, value, onChange, name }) => {
  const [showPassword, setShowPassword] = useState(false);
  return (
    <div className="relative w-full flex items-center mb-3">
      <input
        type={showPassword ? "text" : "password"}
        placeholder={placeholder}
        name={name}
        value={value}
        onChange={onChange}
        className="w-full h-10 outline-none border border-gray-300 dark:border-gray-700 rounded-md py-0 px-3 transition-all duration-200
                   bg-gray-100 dark:bg-dark-blue text-dark-blue dark:text-light-background
                   placeholder-gray-500 dark:placeholder-light-blue-gray
                   focus:outline-none focus:ring-2 focus:ring-medium-blue"
      />
      <button
        type="button"
        onClick={() => setShowPassword(!showPassword)}
        className="absolute right-3 bg-transparent border-none cursor-pointer text-gray-500 dark:text-light-blue-gray text-lg"
      >
        {showPassword ? <FaEyeSlash /> : <FaEye />}
      </button>
    </div>
  );
};

// src/components/auth.jsx - Update SocialLogin component

const SocialLogin = () => {
  const { signInWithOAuth } = useAuth();
  const [loading, setLoading] = useState(null);

  const handleSocialLogin = async (provider) => {
    setLoading(provider);
    await signInWithOAuth(provider);
    setLoading(null);
  };

  return (
    <>
      <div className="my-4 flex justify-center gap-4">
        <button
          onClick={() => handleSocialLogin('google')}
          disabled={loading === 'google'}
          className="social-icon disabled:opacity-50"
          type="button"
        >
          {loading === 'google' ? '...' : <FaGoogle />}
        </button>
        <button
          onClick={() => handleSocialLogin('facebook')}
          disabled={loading === 'facebook'}
          className="social-icon disabled:opacity-50"
          type="button"
        >
          {loading === 'facebook' ? '...' : <FaFacebookF />}
        </button>
        <button
          onClick={() => handleSocialLogin('linkedin_oidc')}
          disabled={loading === 'linkedin_oidc'}
          className="social-icon disabled:opacity-50"
          type="button"
        >
          {loading === 'linkedin_oidc' ? '...' : <FaLinkedinIn />}
        </button>
      </div>
      <span className="text-sm text-gray-500 dark:text-light-blue-gray mb-2">
        or use your email
      </span>
    </>
  );
};

function LoginForm({ switchToSignup }) {
  const { signIn } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    const { user, error } = await signIn(formData.email, formData.password);
    
    setLoading(false);
    
    if (user) {
      navigate('/profile');
    }
  };

  return (
    <>
      <SocialLogin />
      <form className="w-full flex flex-col mt-2" onSubmit={handleSubmit}>
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          required
          className="w-full h-10 outline-none border border-gray-300 dark:border-gray-700 rounded-md py-0 px-3 transition-all duration-200 mb-3
                     bg-gray-100 dark:bg-dark-blue text-dark-blue dark:text-light-background
                     placeholder-gray-500 dark:placeholder-light-blue-gray
                     focus:outline-none focus:ring-2 focus:ring-medium-blue"
        />
        <PasswordInput
          placeholder="Password"
          name="password"
          value={formData.password}
          onChange={handleChange}
        />
        
        <a
          href="#"
          className="text-xs text-gray-600 dark:text-light-blue-gray font-medium no-underline my-2"
        >
          Forgot your password?
        </a>
        <Marginer margin="0.5em" />
        <button
          type="submit"
          disabled={loading}
          className="w-full py-2 px-3 text-white text-base font-semibold border-none rounded-full cursor-pointer transition-all duration-240
                     bg-gradient-to-r from-medium-blue to-dark-blue hover:brightness-110 disabled:opacity-50"
        >
          {loading ? 'Signing In...' : 'Sign In'}
        </button>
        <Marginer margin="0.5em" />
        <p className="text-xs text-gray-600 dark:text-light-blue-gray font-medium">
          Don't have an account?{" "}
          <span
            onClick={switchToSignup}
            className="text-medium-blue dark:text-light-blue-gray font-semibold no-underline cursor-pointer"
          >
            Signup
          </span>
        </p>
      </form>
    </>
  );
}

function SignupForm({ switchToSignin }) {
  const { signUp } = useAuth();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    await signUp(formData.email, formData.password, {
      full_name: formData.username,
    });
    
    setLoading(false);
  };

  return (
    <>
      <SocialLogin />
      <form className="w-full flex flex-col mt-2" onSubmit={handleSubmit}>
        <input
          type="text"
          name="username"
          placeholder="Username"
          value={formData.username}
          onChange={handleChange}
          required
          className="w-full h-10 outline-none border border-gray-300 dark:border-gray-700 rounded-md py-0 px-3 transition-all duration-200 mb-3
                     bg-gray-100 dark:bg-dark-blue text-dark-blue dark:text-light-background
                     placeholder-gray-500 dark:placeholder-light-blue-gray
                     focus:outline-none focus:ring-2 focus:ring-medium-blue"
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          required
          className="w-full h-10 outline-none border border-gray-300 dark:border-gray-700 rounded-md py-0 px-3 transition-all duration-200 mb-3
                     bg-gray-100 dark:bg-dark-blue text-dark-blue dark:text-light-background
                     placeholder-gray-500 dark:placeholder-light-blue-gray
                     focus:outline-none focus:ring-2 focus:ring-medium-blue"
        />
        <PasswordInput
          placeholder="Password"
          name="password"
          value={formData.password}
          onChange={handleChange}
        />
        <Marginer margin="0.5em" />
        <button
          type="submit"
          disabled={loading}
          className="w-full py-2 px-3 text-white text-base font-semibold border-none rounded-full cursor-pointer transition-all duration-240
                     bg-gradient-to-r from-medium-blue to-dark-blue hover:brightness-110 disabled:opacity-50"
        >
          {loading ? 'Creating Account...' : 'Sign Up'}
        </button>
        <Marginer margin="0.5em" />
        <p className="text-xs text-gray-600 dark:text-light-blue-gray font-medium">
          Already have an account?{" "}
          <span
            onClick={switchToSignin}
            className="text-medium-blue dark:text-light-blue-gray font-semibold no-underline cursor-pointer"
          >
            Signin
          </span>
        </p>
      </form>
    </>
  );
}

export default function Auth() {
  const [isExpanded, setExpanded] = useState(false);
  const [active, setActive] = useState("signin");
  const { theme } = useTheme();

  const backdropVariants = {
    expanded: {
      width: "233%",
      height: "1050px",
      borderRadius: "20%",
      transform: "rotate(60deg)",
    },
    collapsed: {
      width: "140%",
      height: "520px",
      borderRadius: "50%",
      transform: "rotate(60deg)",
    },
  };

  const expandingTransition = { type: "spring", duration: 2.3, stiffness: 30 };

  const playExpandingAnimation = () => {
    setExpanded(true);
    setTimeout(
      () => setExpanded(false),
      expandingTransition.duration * 1000 - 1500
    );
  };

  const switchToSignup = () => {
    playExpandingAnimation();
    setTimeout(() => setActive("signup"), 400);
  };

  const switchToSignin = () => {
    playExpandingAnimation();
    setTimeout(() => setActive("signin"), 400);
  };

  return (
    <div className="bg-white dark:bg-dark-blue">
      <div className="flex-grow flex flex-col items-center justify-center p-4">
        <div
          className="w-full max-w-sm flex flex-col rounded-2xl bg-white dark:bg-darker-blue shadow-2xl relative overflow-hidden m-4"
          style={{
            boxShadow:
              theme === "dark"
                ? "0 0 15px rgba(0,0,0,0.5)"
                : "0 0 15px rgba(17, 45, 78, 0.25)",
          }}
        >
          <div className="w-full h-52 flex flex-col justify-end p-7 pb-12">
            <motion.div
              className="absolute w-[140%] h-[520px] rounded-full top-[-300px] left-[-90px] rotate-[60deg] z-20
                         bg-gradient-to-r from-medium-blue to-dark-blue"
              initial={false}
              animate={isExpanded ? "expanded" : "collapsed"}
              variants={backdropVariants}
              transition={expandingTransition}
            />
            {active === "signin" && (
              <div className="w-full flex flex-col z-30">
                <h1 className="text-3xl font-semibold leading-tight text-white">
                  Welcome
                </h1>
                <h1 className="text-3xl font-semibold leading-tight text-white">
                  Back
                </h1>
                <p className="text-xs font-medium text-white mt-2">
                  Please sign-in to continue!
                </p>
              </div>
            )}
            {active === "signup" && (
              <div className="w-full flex flex-col z-30">
                <h1 className="text-3xl font-semibold leading-tight text-white">
                  Create
                </h1>
                <h1 className="text-3xl font-semibold leading-tight text-white">
                  Account
                </h1>
                <p className="text-xs font-medium text-white mt-2">
                  Please sign-up to continue!
                </p>
              </div>
            )}
          </div>
          <div className="w-full flex pb-8 flex-col items-center px-7 relative z-10">
            {active === "signin" && <LoginForm switchToSignup={switchToSignup} />}
            {active === "signup" && <SignupForm switchToSignin={switchToSignin} />}
          </div>
        </div>
      </div>
    </div>
  );
}