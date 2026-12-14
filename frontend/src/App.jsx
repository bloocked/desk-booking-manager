import { Route, Routes } from "react-router";
import Header from "./components/Layout/Header.jsx";
import Footer from "./components/Layout/Footer.jsx";
import Profile from "./pages/Profile.jsx";
import Home from "./pages/Home.jsx";

// pages are public (anyone can browse desks);
// actions that modify data (reserve, cancel) require login
function App() {
    // flex column + flex-1 on main pushes the footer to the bottom on short pages
    return (
        <div className="flex min-h-screen flex-col bg-gray-100 text-gray-900">
            <Header />
            <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-8">
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/profile" element={<Profile />} />
                </Routes>
            </main>
            <Footer />
        </div>
    );
}

export default App;
