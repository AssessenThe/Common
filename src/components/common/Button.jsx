export default function Button({
  children,
  variant = "primary",
  size = "",
  onClick,
  icon: Icon,
  ...props
}) {
  return (
    <button
      className={`button ${variant} ${size}`}
      onClick={onClick}
      {...props}
    >
      {Icon && <Icon size={15} />}
      {children}
    </button>
  );
}
