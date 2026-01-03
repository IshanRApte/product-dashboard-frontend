export default function ViewToggle({ view, setView }) {
  return (
    <div className="toggle">
      <button
        className={view === "list" ? "active" : ""}
        onClick={() => setView("list")}
      >
        List View
      </button>
      <button
        className={view === "grid" ? "active" : ""}
        onClick={() => setView("grid")}
      >
        Card View
      </button>
    </div>
  );
}
