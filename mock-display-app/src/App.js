import { useEffect, useState } from "react";

function App() {
  const [queue, setQueue] = useState([]);

  useEffect(() => {
    const ws = new WebSocket("ws://localhost:4000");
    ws.onmessage = (event) => {
      const data = JSON.parse(event.data);
      if (data.branchId === "B001") {
        setQueue(data.queue);
      }
    };
  }, []);

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>📺 Branch B001 Queue Display</h1>
      <ul>
        {queue.map((slip, i) => (
          <li key={i}>
            {slip.slipId} → Counter {slip.counter}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
