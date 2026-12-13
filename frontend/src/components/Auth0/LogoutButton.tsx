import { useAuth0 } from "@auth0/auth0-react";

const LogoutButton = () => {
  const { logout } = useAuth0();
  return (
    <button
      onClick={() => logout({ logoutParams: { returnTo: window.location.origin } })}
      className="flex justify-center border border-black px-4 py-2 w-40 rounded hover:bg-gray-200"
    >
      Log Out
    </button>
  );
};

export default LogoutButton;