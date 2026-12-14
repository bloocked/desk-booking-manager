import { useAuth0 } from "@auth0/auth0-react";

const LoginButton = () => {
  const { loginWithRedirect } = useAuth0();
  return (
    <button 
      onClick={() => loginWithRedirect()}
      className="rounded bg-gray-200 px-3 py-1.5 text-sm font-medium text-gray-900 hover:bg-gray-300"
    >
      Log In
    </button>
  );
};

export default LoginButton;