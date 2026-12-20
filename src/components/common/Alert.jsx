import { Check, Clock3, CircleAlert, Info } from "lucide-react";

export default function Alert({ tone = "info", children }) {
  const Icon =
    tone === "warning"
      ? CircleAlert
      : tone === "success"
        ? Check
        : tone === "neutral"
          ? Clock3
          : Info;
  return (
    <div className={`alert ${tone}`}>
      <Icon size={16} />
      <span>{children}</span>
    </div>
  );
}
