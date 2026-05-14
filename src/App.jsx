import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Housing from "./pages/Listings";   // ✅ renamed Listings → Housing
import Roommates from "./pages/Roommates";
import AddHousing from "./pages/AddHousing"; 
import AddRoommate from "./pages/AddRoommate";
import Login from "./pages/Login";
import SignUp from "./pages/SignUp";
import Requests from "./pages/Requests";   // ✅ import Requests page
import Chats from "./pages/Chats";         // ✅ import Chats list page
import Chat from "./pages/Chat";           // ✅ import single Chat page
import { useAuth } from "./lib/AuthContext";

function PrivateRoute({ children }) {
  const { user } = useAuth();
  return user ? children : <Navigate to="/login" />;
}

export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0f172a] to-[#1e293b] text-white">
      <Navbar />
      <Routes>
        {/* Public routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />

        {/* Protected routes */}
        <Route
          path="/"
          element={
            <PrivateRoute>
              <Home />
            </PrivateRoute>
          }
        />
        <Route
          path="/housing"
          element={
            <PrivateRoute>
              <Housing />
            </PrivateRoute>
          }
        />
        <Route
          path="/roommates"
          element={
            <PrivateRoute>
              <Roommates />
            </PrivateRoute>
          }
        />
        <Route
          path="/add-housing"
          element={
            <PrivateRoute>
              <AddHousing />
            </PrivateRoute>
          }
        />
        <Route
          path="/add-roommate"
          element={
            <PrivateRoute>
              <AddRoommate />
            </PrivateRoute>
          }
        />

        {/* Requests & Chats */}
        <Route
          path="/requests"
          element={
            <PrivateRoute>
              <Requests />
            </PrivateRoute>
          }
        />
        <Route
          path="/chats"
          element={
            <PrivateRoute>
              <Chats />
            </PrivateRoute>
          }
        />
        <Route
          path="/chat/:chatId"
          element={
            <PrivateRoute>
              <Chat />
            </PrivateRoute>
          }
        />
      </Routes>
    </div>
  );
}
