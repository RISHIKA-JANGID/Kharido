
import { useState } from "react";
import {
  Link,
  useNavigate
} from "react-router-dom";
import API_URL from "../config";

function Register() {
  const navigate = useNavigate();

  const [name, setName] =
    useState("");

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const handleRegister = async (event) => {
    event.preventDefault();

    try {
      const response = await fetch(
        `${API_URL}/api/auth/register`,
        {
          method: "POST",
          headers: {
            "Content-Type":
              "application/json"
          },
          body: JSON.stringify({
            name,
            email,
            password
          })
        }
      );

      const data =
        await response.json();

      if (!response.ok) {
        alert(
          data.message ||
            "Registration failed."
        );
        return;
      }

      alert(
        "Registration successful! Please login."
      );

      navigate("/login");
    } catch (error) {
      console.error(
        "Register error:",
        error
      );

      alert(
        "Unable to connect to server."
      );
    }
  };

  return (
    <section className="auth-page">
      <div className="auth-card">
        <h1>Create Account</h1>

        <p>
          Create your Kharido account
        </p>

        <form
          onSubmit={handleRegister}
        >
          <input
            type="text"
            placeholder="Full name"
            value={name}
            onChange={(event) =>
              setName(
                event.target.value
              )
            }
            required
          />

          <input
            type="email"
            placeholder="Email address"
            value={email}
            onChange={(event) =>
              setEmail(
                event.target.value
              )
            }
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(event) =>
              setPassword(
                event.target.value
              )
            }
            required
          />

          <button type="submit">
            Register
          </button>
        </form>

        <p className="auth-bottom">
          Already have an account?{" "}
          <Link to="/login">
            Login
          </Link>
        </p>
      </div>
    </section>
  );
}

export default Register;
