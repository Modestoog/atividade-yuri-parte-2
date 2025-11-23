import { useEffect, useState } from "react";
import { auth } from "./config/firebase";
import { onAuthStateChanged, signOut } from "firebase/auth";

import IA from "./components/IA";
import Auth from "./components/Auth";
import Locais from "./components/Locais";

export default function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    return onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
  }, []);

  const logout = () => signOut(auth);

  return (
    <div className="App">
      <h1>Firebase + React</h1>

      {!user ? (
        <Auth />
      ) : (
        <>
          <p>Seu nome: {user.displayName}</p>
          <button onClick={logout}>Logout</button>
          <Locais />
        </>
      )}

      <IA />
    </div>
  );
}
