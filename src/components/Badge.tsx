type BadgeProps = {
  children: React.ReactNode;
  color?: "green" | "red" | "gray" | "yellow";
};

const colorClasses = {
  green: "bg-green-100 text-green-800",
  red: "bg-red-100 text-red-800",
  gray: "bg-gray-100 text-gray-700",
  yellow: "bg-yellow-100 text-yellow-800",
};

export default function Badge({ children, color = "gray" }: BadgeProps) {
  return (
    <span
      className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${colorClasses[color]}`}
    >
      {children}
    </span>
  );
}