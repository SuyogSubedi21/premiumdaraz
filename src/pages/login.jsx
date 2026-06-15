import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useLoginMutation } from "../services/loginAPI";

function Login() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const [login, { data, isLoading, error }] = useLoginMutation();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const result = await login({
        username,
        password,
        expiresInMins: 30,
      }).unwrap();

      localStorage.setItem("user", JSON.stringify(result));

      alert("Login Successful");
      navigate("/profile");
    } catch (err) {
      alert("Invalid Credentials");
    }
  };

  return (
    <div className="login-container">

      <form className="login-card" onSubmit={handleSubmit}>

        <h1>Login</h1>

        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        /><br></br>

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button type="submit">
          {isLoading ? "Loading..." : "Login"}
        </button>

        {data && (
          <p className="success">
            Welcome {data.firstName}
          </p>
        )}

        {error && (
          <p className="error">
            Login Failed
          </p>
        )}

      </form>

    </div>
  );
}

export default Login;