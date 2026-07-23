export default function TabButton({ children, click, isActive }) {
  return (
    <li>
      <button className={isActive ? "active" : ""} onClick={click}>
        {children}
      </button>
    </li>
  );
}
