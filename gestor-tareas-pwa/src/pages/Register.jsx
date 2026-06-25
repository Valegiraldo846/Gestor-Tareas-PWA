import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import { registerUser } from "../services/authService";

const Register = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Validaciones
  const validarFormulario = () => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // Mínimo 8 caracteres, una mayúscula y un número
    const passwordRegex = /^(?=.*[A-Z])(?=.*\d).{8,}$/;

    if (!emailRegex.test(email)) {
      Swal.fire({
        icon: "error",
        title: "Correo inválido",
        text: "Ingrese un correo electrónico válido.",
      });
      return false;
    }

    if (!passwordRegex.test(password)) {
      Swal.fire({
        icon: "error",
        title: "Contraseña inválida",
        text: "La contraseña debe tener mínimo 8 caracteres, una letra mayúscula y un número.",
      });
      return false;
    }

    return true;
  };

  // Registro
  const handleRegister = async (e) => {
    e.preventDefault();

    if (!validarFormulario()) return;

    try {
      await registerUser(email, password);

      await Swal.fire({
        icon: "success",
        title: "Registro exitoso",
        text: "La cuenta fue creada correctamente.",
        confirmButtonText: "Continuar",
      });

      setEmail("");
      setPassword("");

      // Redirigir al Dashboard
      navigate("/dashboard");
    } catch (error) {
      let mensaje = "Ocurrió un error al registrar el usuario.";

      switch (error.code) {
        case "auth/email-already-in-use":
          mensaje = "Este correo ya se encuentra registrado.";
          break;

        case "auth/invalid-email":
          mensaje = "El correo electrónico no es válido.";
          break;

        case "auth/weak-password":
          mensaje = "La contraseña es demasiado débil.";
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

  return (
    <div
      style={{
        width: "350px",
        margin: "80px auto",
        textAlign: "center",
      }}
    >
      <h1>Crear Cuenta</h1>

      <form onSubmit={handleRegister}>
        <div>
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
        </div>

        <div>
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
        </div>

        <button
          type="submit"
          style={{
            width: "100%",
            padding: "10px",
            cursor: "pointer",
          }}
        >
          Registrarse
        </button>

        <br />
        <br />

        <button
          type="button"
          onClick={() => navigate("/")}
          style={{
            width: "100%",
            padding: "10px",
            cursor: "pointer",
          }}
        >
          Volver al Login
        </button>
      </form>
    </div>
  );
};

export default Register;