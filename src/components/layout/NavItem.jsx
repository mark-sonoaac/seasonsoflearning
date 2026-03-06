export default function NavItem({ label, viewId, activeView, onClick }) {
  return (
    <button
      className={`nav-item${activeView === viewId ? ' active' : ''}`}
      onClick={() => onClick(viewId)}
    >
      {label}
    </button>
  );
}
