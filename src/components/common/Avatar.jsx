export default function Avatar({ initials, color = "mint", small = false }) {
  return (
    <span className={`avatar ${color} ${small ? "small" : ""}`}>
      {initials}
    </span>
  );
}
