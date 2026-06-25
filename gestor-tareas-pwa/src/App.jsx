import { useAuth } from "./context/AuthContext";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";

function App() {
  const { currentUser, loading } = useAuth();

  if (loading) return <h2>Cargando...</h2>;

  return currentUser ? <Dashboard /> : <Login />;
}

export default App;