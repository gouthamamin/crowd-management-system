import { useState } from "react";
import { LuEye, LuEyeOff } from "react-icons/lu";
import { useApi } from "../../hooks/useApi";
import { API_ENDPOINTS } from "../../constants/apiEndpoints";
import { useAuth } from "../../hooks/useAuth";
import { useNavigate } from "react-router-dom";

interface iLoginData {
  email: string
  password: string
};

interface iLoginResponse {
  token: string
};

const Login = () => {
  const { apiRequest, error, isLoading } = useApi<iLoginResponse>();
  const { login } = useAuth();
  const navigate = useNavigate();

  const [loginFormData, setLoginFormData] = useState<iLoginData>({
    email: "",
    password: ""
  });
  const [showPassword, setShowPassword] = useState<boolean>(false);

  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log("login data :", loginFormData);

    const data = await apiRequest({
      url: import.meta.env.VITE_API_BASE_URL + API_ENDPOINTS.LOGIN,
      method: "POST",
      body: loginFormData
    });
    console.log(data)

    if (data) {
      login(data.token);
      navigate("/dashboard")
    }
  };

  return (
    <div className="w-full min-h-screen flex flex-col items-center bg-background text-text px-4">
      <h1 className="text-lg font-semibold mt-16 md:text-2xl text-center">
        Welcome to Crowd Management System
      </h1>

      <form
        className="w-full max-w-sm mt-8 bg-surface p-6 rounded-lg border border-border shadow-sm flex flex-col gap-1"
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
            className="w-full px-3 py-2 text-sm border border-border rounded-md focus:outline-none focus:ring-1 focus:ring-border"
          />
        </div>

        <div className="flex flex-col gap-1.5 mt-2">
          <label className="text-sm font-medium text-text-secondary">
            Password :
          </label>
          <div className="w-full px-3 py-2  flex items-center text-sm border border-border rounded-md focus-within:outline-none focus-within:ring-1 focus-within:ring-border">
            <input
              type={showPassword ? "text" : "password"}
              value={loginFormData.password}
              onChange={(e) => setLoginFormData({
                ...loginFormData,
                password: e.target.value
              })}
              placeholder="Enter your password"
              className="flex-1 focus:outline-none"
            />
            {showPassword ?
              <LuEyeOff
                className="text-xl text-text-secondary w-5 h-5 cursor-pointer"
                onClick={() => setShowPassword((prev) => !prev)}
              /> :
              <LuEye
                className="text-xl text-text-secondary w-5 h-5 cursor-pointer"
                onClick={() => setShowPassword((prev) => !prev)}
              />
            }
          </div>

        </div>

        <span className="text-right font-medium text-error text-xs italic">{error}</span>

        <button
          type="submit"
          className="w-full mt-4 py-2 px-4 bg-primary text-surface text-sm font-medium rounded-md hover:opacity-90 cursor-pointer"
        >
          {isLoading ? "Please wait.." : "Login"}
        </button>
      </form>
    </div>
  );
};

export default Login;