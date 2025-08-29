import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Listings from "./pages/Listings";
import Post from "./pages/Post";
import Roommates from "./pages/Roommates";

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/listings" element={<Listings />} />
        <Route path="/post" element={<Post />} />
        <Route path="/roommates" element={<Roommates />} />
      </Routes>
    </div>
  );
}

