export default function RoleSwitcher({ role, onChange }) {
  return (
    <div className="role-switcher">
      <div className="role-label">VIEW AS</div>
      <select value={role} onChange={event => onChange(event.target.value)}>
        <option value="admin">Admin · All modules</option>
        <option value="editor">Editor · Projects + Clients</option>
      </select>
    </div>
  );
}
