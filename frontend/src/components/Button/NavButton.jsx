import { Link } from "react-router";

// Link navigates client-side, so the page (and the Auth0 session in memory) isn't reloaded
const NavButton = ({ to, label }) => {
    return (
        <Link to={to} className="flex justify-center border border-black px-4 py-2 w-40 rounded hover:bg-gray-200">
            {label}
        </Link>
    );
}

export default NavButton;
