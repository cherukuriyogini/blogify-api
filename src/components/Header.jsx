import { useAuth } from "../context/AuthContext";

function Header() {

  const { user, isAuthenticated, logout } = useAuth();

  return (
    <nav>

      {isAuthenticated() ? (
        <>
          <span>Hello {user?.name}</span>

          <button onClick={logout}>
            Logout
          </button>
        </>
      ) : (
        <>
          <a href="/login">Login</a>
        </>
      )}

    </nav>
  );
}

export default Header;