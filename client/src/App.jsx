import { useEffect, useState } from "react";
import api from "./api/axios";

function App() {
  const [status, setStatus] = useState("checking...");

  useEffect(() => {
    api
      .get("/health")
      .then((res) => setStatus(res.data.status))
      .catch(() => setStatus("backend unreachable"));
  }, []);

  return (
    <div>
      <h1>Placement & Interview Prep Tracker</h1>
      <p>Backend status: {status}</p>
    </div>
  );
}

export default App;
