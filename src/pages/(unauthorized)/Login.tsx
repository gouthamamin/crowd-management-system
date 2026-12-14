import { useState } from "react";

interface iLoginData {
  email: string
  password: string
};

const Login = () => {
  const [loginFormData, setLoginFormData] = useState<iLoginData>({
    email: "",
    password: ""
  });
  
  const handleLogin = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log("login data :", loginFormData);
  };

  return (
    <div className="w-full min-h-screen flex flex-col items-center bg-background text-text">
      <h1 className="text-lg font-semibold mt-16 md:text-2xl text-center">
        Welcome to Crowd Management System
      </h1>

      <form
        className="w-full max-w-sm mt-8 bg-surface p-6 rounded-lg border border-border shadow-sm flex flex-col gap-4"
        onSubmit={handleLogin}
      >
        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium text-text-secondary">
            Email Id :
          </label>
          <input
            type="email"
            onChange={(e) => setLoginFormData({
              ...loginFormData,
              email: e.target.value
            })}
            placeholder="Enter your email"
            className="w-full px-3 py-2 text-sm border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-gray-400"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium text-text-secondary">
            Password :
          </label>
          <input
            type="password"
            value={loginFormData.password}
            onChange={(e) => setLoginFormData({
              ...loginFormData,
              password: e.target.value
            })}
            placeholder="Enter your password"
            className="w-full px-3 py-2 text-sm border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-gray-400"
          />
        </div>

        <button
          type="submit"
          className="w-full mt-2 py-2 px-4 bg-primary text-surface text-sm font-medium rounded-md hover:opacity-90 cursor-pointer"
        >
          Login
        </button>
      </form>
    </div>
  );
};

export default Login;