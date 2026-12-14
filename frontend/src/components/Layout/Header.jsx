import { Link, NavLink } from "react-router";
import { useAuth0 } from "@auth0/auth0-react";
import LoginButton from "../Auth0/LoginButton";
import LogoutButton from "../Auth0/LogoutButton";

// NavLink navigates client-side (no full page reload) and knows if its route is active
const navLinkClass = ({ isActive }) =>
    `border-b-2 px-1 py-1 text-sm font-medium ${
        isActive ? "border-gray-900 text-gray-900" : "border-transparent text-gray-600 hover:text-gray-900"
    }`;

const Header = () => {
    const { user, isAuthenticated, isLoading } = useAuth0();

    return (
        <header className="border-b border-gray-200 bg-white">
            <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3">
                <Link to="/" className="text-lg font-semibold">
                    Desk Booking
                </Link>

                <nav className="flex items-center gap-4">
                    <NavLink to="/" end className={navLinkClass}>
                        Schedule
                    </NavLink>
                    <NavLink to="/profile" className={navLinkClass}>
                        My reservations
                    </NavLink>

                    {!isLoading && (
                        <div className="ml-4 flex items-center gap-3">
                            {isAuthenticated && user.picture && (
                                <img
                                    src={user.picture}
                                    alt={user.name}
                                    title={user.name}
                                    referrerPolicy="no-referrer"
                                    className="h-8 w-8 rounded-full"
                                />
                            )}
                            {isAuthenticated ? <LogoutButton /> : <LoginButton />}
                        </div>
                    )}
                </nav>
            </div>
        </header>
    );
};

export default Header;
