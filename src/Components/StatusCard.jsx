import { STATUS_CONFIG } from "../Config/statusConfig";

function StatusCard({ status }) {
  const config = STATUS_CONFIG[status];

  return (
    <div
      style={{
        backgroundColor: config.background,
        color: config.text,
        border: `2px solid ${config.border}`,
        padding: "30px",
        borderRadius: "12px",
        fontSize: "20px",
        transition: "all 0.3s ease",
      }}
    >
      Current Status: <strong>{config.label}</strong>
    </div>
  );
}

export default StatusCard;
