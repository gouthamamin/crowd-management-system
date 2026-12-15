import LoginForm from "../../components/LoginForm";

const Login = () => {

  return (
    <div className="w-full min-h-screen flex flex-col items-center bg-background text-text px-4">
      <h1 className="text-lg font-semibold mt-16 md:text-2xl text-center">
        Welcome to the Crowd Management System
      </h1>

      <LoginForm />
    </div>
  );
};

export default Login;