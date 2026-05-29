import { useState, useEffect } from "react";
import SmartRxManager from "./SmartRxManager";
import LoginScreen from "./LoginScreen";
import { onAuthStateChange } from "./firebase";

function App() {
  const [user, setUser] = useState(null);
  useEffect(() => {
    const unsub = onAuthStateChange(setUser);
    return unsub;
  }, []);
  return user ? <SmartRxManager user={user} /> : <LoginScreen />;
}
export default App;
