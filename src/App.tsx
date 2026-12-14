import { Route, Routes } from "react-router-dom";
import Login from "./pages/(unauthorized)/Login";
import Dashboard from "./pages/(authorized)/Dashboard";
import ProtectedRoute from "./utils/ProtectedRoute";

const App = () => {
  return (
    <Routes>
      <Route path="/login" element={<Login />}></Route>
      <Route element={<ProtectedRoute />}>
        <Route path="/dashboard" element={<Dashboard />}></Route>
      </Route>
    </Routes>
  );
};

export default App;