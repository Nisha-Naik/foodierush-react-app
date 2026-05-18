import "./Toast.css";

export default function Toast({ msg, type = "success" }) {
  return (
    <div className={`toast toast-${type}`}>
      <span className="toast-icon">{type === "success" ? "✓" : "✕"}</span>
      {msg}
    </div>
  );
}
