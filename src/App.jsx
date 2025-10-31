import { useState } from "react";
import "./App.css";
import { LoginForm } from "./components/LoginForm";
import { UserHeader } from "./components/UserHeader";
import { WelcomeMessage } from "./components/WelcomeMessage";

function App() {
  // e.g. {
  // name: "Ralf",
  // password: "1234",
  // }
  const [user, setUser] = useState(null);

  console.log("App has been rendered");
  console.log("user: ", user);

  return (
    <>
      <UserHeader
        user={user}
        onLogout={() => {
          setUser(null);
        }}
      />
      <LoginForm
        onLogin={(newUser) => {
          console.log("newUser", newUser);
          setUser(newUser);
        }}
      />
      <WelcomeMessage name={user?.name} />
    </>
  );
}

export default App;
