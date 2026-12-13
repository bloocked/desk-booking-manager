import { useAuth0 } from "@auth0/auth0-react";

const LoginButton = () => {
  const { loginWithRedirect } = useAuth0();
  return (
    <button 
      onClick={() => loginWithRedirect()} 
      className="flex justify-center border border-black px-4 py-2 w-40 rounded hover:bg-gray-200"
    >
      Log In
    </button>
  );
};

export default LoginButton;