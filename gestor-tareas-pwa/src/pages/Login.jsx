import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import { loginUser, loginWithGoogle } from "../services/authService";

const Login = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const validarFormulario = () => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      Swal.fire({
        icon: "error",
        title: "Correo inválido",
        text: "Ingrese un correo electrónico válido.",
      });
      return false;
    }

    if (password.trim() === "") {
      Swal.fire({
        icon: "error",
        title: "Contraseña requerida",
        text: "Ingrese su contraseña.",
      });
      return false;
    }

    return true;
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!validarFormulario()) return;

    try {
      await loginUser(email, password);

      await Swal.fire({
        icon: "success",
        title: "Bienvenido",
        text: "Inicio de sesión exitoso.",
        confirmButtonText: "Continuar",
      });

      navigate("/dashboard");
    } catch (error) {
      let mensaje = "No fue posible iniciar sesión.";

      switch (error.code) {
        case "auth/user-not-found":
          mensaje = "No existe una cuenta con este correo.";
          break;

        case "auth/wrong-password":
          mensaje = "La contraseña es incorrecta.";
          break;

        case "auth/invalid-credential":
          mensaje = "Correo o contraseña incorrectos.";
          break;

        case "auth/invalid-email":
          mensaje = "Correo electrónico inválido.";
          break;

        default:
          mensaje = error.message;
      }

      Swal.fire({
        icon: "error",
        title: "Error",
        text: mensaje,
      });
    }
  };

  const handleGoogleLogin = async () => {
    try {
      await loginWithGoogle();

      await Swal.fire({
        icon: "success",
        title: "Bienvenido",
        text: "Has iniciado sesión con Google.",
        confirmButtonText: "Continuar",
      });

      navigate("/dashboard");
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Error",
        text: error.message,
      });
    }
  };

  return (
    <div
      style={{
        width: "350px",
        margin: "80px auto",
        textAlign: "center",
      }}
    >
      <h1>Iniciar Sesión</h1>

      <form onSubmit={handleLogin}>
        <input
          type="email"
          placeholder="Correo electrónico"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{
            width: "100%",
            padding: "10px",
            marginBottom: "15px",
          }}
        />

        <input
          type="password"
          placeholder="Contraseña"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{
            width: "100%",
            padding: "10px",
            marginBottom: "20px",
          }}
        />

        <button
          type="submit"
          style={{
            width: "100%",
            padding: "10px",
            cursor: "pointer",
          }}
        >
          Iniciar Sesión
        </button>
      </form>

      <br />

      <button
        onClick={handleGoogleLogin}
        style={{
          width: "100%",
          padding: "10px",
          cursor: "pointer",
        }}
      >
        Iniciar con Google
      </button>

      <br />
      <br />

      <button
        onClick={() => navigate("/register")}
        style={{
          width: "100%",
          padding: "10px",
          cursor: "pointer",
        }}
      >
        Crear Cuenta
      </button>
    </div>
  );
};

export default Login;