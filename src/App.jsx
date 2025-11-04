import "./App.css";
import { Routes, Route } from "react-router-dom";
import RootLayout from "./components/layouts/RootLayout";
import Home from "./components/pages/Home";
import Signup from "./components/pages/Signup";
import Login from "./components/pages/Login";
import Dsahboard from "./components/pages/Dsahboard";

function App() {
  return (
    <>
      <Routes>
        <Route element={<RootLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/signup" element={<Signup />} />;
          <Route path="/login" element={<Login />} />;
          <Route path="*" element={<Error />} />
        </Route>
        <Route path="/dashboard" element={<Dsahboard />} />;
      </Routes>
    </>
  );
}

export default App;
