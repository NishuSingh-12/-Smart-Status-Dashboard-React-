import { useState } from "react";
import { STATUS_CONFIG } from "./Config/statusConfig";
import StatusCard from "./Components/StatusCard";
import StatusButton from "./Components/StatusButton";

function App() {
  const [status, setStatus] = useState("active");

  return (
    <div style={{ padding: "40px" }}>
      <StatusCard status={status} />

      <div style={{ marginTop: "20px" }}>
        {Object.keys(STATUS_CONFIG).map((key) => (
          <StatusButton
            key={key}
            label={STATUS_CONFIG[key].label}
            onClick={() => setStatus(key)}
            active={status === key}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
