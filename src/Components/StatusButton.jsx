function StatusButton({ label, onClick, active }) {
  return (
    <button
      onClick={onClick}
      style={{
        marginRight: "10px",
        padding: "10px 16px",
        borderRadius: "6px",
        border: active ? "2px solid black" : "1px solid gray",
        backgroundColor: active ? "#000" : "#fff",
        color: active ? "#fff" : "#000",
        cursor: "pointer",
      }}
    >
      {label}
    </button>
  );
}

export default StatusButton;
