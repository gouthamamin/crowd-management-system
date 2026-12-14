import { Route, Routes } from "react-router-dom";
import Login from "./pages/(unauthorized)/Login";
import Dashboard from "./pages/(authorized)/Dashboard";

const App = () => {
  return (
    <Routes>
      <Route path="/login" element={<Login />}></Route>
      <Route path="/dashboard" element={<Dashboard />}></Route>
    </Routes>
  );
};

export default App;