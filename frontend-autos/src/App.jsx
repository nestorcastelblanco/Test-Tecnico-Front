import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Cars from "./pages/Cars";

function App() {
  const token = localStorage.getItem("token");

  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route
        path="/cars"
        element={token ? <Cars /> : <Navigate to="/" />}
      />
    </Routes>
  );
}

export default App;