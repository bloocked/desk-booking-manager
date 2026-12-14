import { Route, Routes } from "react-router";
import Header from "./components/Layout/Header.jsx";
import Profile from "./pages/Profile.jsx";
import Home from "./pages/Home.jsx";

// pages are public (anyone can browse desks);
// actions that modify data (reserve, cancel) require login
function App() {
    return (
        <div className="min-h-screen bg-gray-100 text-gray-900">
            <Header />
            <main className="mx-auto max-w-6xl px-6 py-8">
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/profile" element={<Profile />} />
                </Routes>
            </main>
        </div>
    );
}

export default App;
