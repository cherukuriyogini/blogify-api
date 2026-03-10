import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

function Login() {

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = async () => {

    const response = await fetch("/api/login", {
      method: "POST"
    });

    const data = await response.json();

    if (response.ok) {

      login(data.user, data.token);

      navigate("/dashboard");
    }
  };

  return (
    <button onClick={handleLogin}>
      Login
    </button>
  );
}

export default Login;