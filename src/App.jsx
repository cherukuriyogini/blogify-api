import { BrowserRouter } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>

        {/* all your routes here */}

      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;