import { useState } from "react";
import loginService from "../services/login";
import blogService from "../services/blogs";
import Notification from "./Notification";
import { useNavigate } from "react-router-dom";
import { Button, TextField } from "@mui/material";

const LoginForm = ({ error, message, setUser, setError }) => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const user = await loginService.login({ username, password });
      window.localStorage.setItem("user", JSON.stringify(user));
      blogService.setToken(user.token);
      setUser(user);

      setUsername("");
      setPassword("");
      navigate("/");
    } catch {
      setError("wrong user name or password");
      setTimeout(() => {
        setError(null);
      }, 5000);
    }
  };

  return (
    <div>
      <h2>log in to application</h2>
      <Notification
        message={error ? error : message}
        type={`${error ? "error" : "success"}`}
      />
      <form onSubmit={handleLogin}>
        {/* <div>
          <label>
            username
            <input
              type="text"
              value={username}
              onChange={({ target }) => setUsername(target.value)}
            />
          </label>
        </div> */}
        <div>
          <TextField
            label="username"
            value={username}
            variant="standard"
            sx={{ mb: 1 }}
            onChange={({ target }) => setUsername(target.value)}
          />
        </div>
        <div>
          <TextField
            label="password"
            type="password"
            variant="standard"
            sx={{ mb: 1 }}
            value={password}
            onChange={({ target }) => setPassword(target.value)}
          />
        </div>
        {/* <div>
          <label>
            password
            <input
              type="password"
              value={password}
              onChange={({ target }) => setPassword(target.value)}
            />
          </label>
        </div>
        <button type="submit">login</button> */}

        <Button type="submit" variant="contained">
          login
        </Button>
      </form>
    </div>
  );
};

export default LoginForm;
