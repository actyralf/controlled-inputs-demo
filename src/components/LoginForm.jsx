import "./LoginForm.css";
import { useState } from "react";

export function LoginForm({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  function handleSubmit(e) {
    e.preventDefault();
    console.log("Form has been submitted");
    console.log(username);
    console.log(password);
    onLogin({
      name: username,
      password: password,
    });
    setUsername("");
    setPassword("");
  }
  return (
    <form onSubmit={handleSubmit} className="form-container">
      <input
        value={username}
        onChange={(e) => {
          setUsername(e.target.value);
        }}
        name="name"
        type="text"
        placeholder="Name"
      />
      <input
        value={password}
        onChange={(e) => {
          setPassword(e.target.value);
        }}
        name="password"
        type="password"
        placeholder="Password"
      />
      <button>Submit</button>
    </form>
  );
}
