import { useAuth0 } from "@auth0/auth0-react";

const LogoutButton = () => {
  const { logout } = useAuth0();
  return (
    <button
      onClick={() => logout({ logoutParams: { returnTo: window.location.origin } })}
      className="rounded bg-gray-200 px-3 py-1.5 text-sm font-medium text-gray-900 hover:bg-gray-300"
    >
      Log Out
    </button>
  );
};

export default LogoutButton;