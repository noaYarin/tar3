import UserSearch from "./UserSearch";
import { useState } from "react";

import "./App.css";
import Timer from "./Timer";

function App() {
  const [showTimer, setShowTimer] = useState(false);

  const ToggleTimer = () => setShowTimer((prevState) => !prevState);

  return (
    <div id="root">
      <UserSearch />
      <button onClick={ToggleTimer}>Toggle Timer</button>
      {showTimer && <Timer />}
    </div>
  );
}

export default App;
