import { lazy, Suspense } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import Login from "./pages/(unauthorized)/Login";
import ProtectedRoute from "./utils/ProtectedRoute";
import LoadingFallback from "./components/LoadingFallback";

const Dashboard = lazy(() => import("./pages/(authorized)/Dashboard"));

const App = () => {
  return (
    <div className="w-full h-screen bg-background">
      <Suspense fallback={<LoadingFallback />}>
        <Routes>
          <Route path="/login" element={<Login />}></Route>
          <Route element={<ProtectedRoute />}>
            <Route path="/dashboard" element={<Dashboard />}></Route>
          </Route>
          <Route path="*" element={<Navigate replace to="/dashboard" />}></Route>
        </Routes>
      </Suspense>
    </div>
  );
};

export default App;