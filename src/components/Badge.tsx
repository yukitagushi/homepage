type BadgeProps = {
  children: React.ReactNode;
  className?: string;
};

const categoryColors: Record<string, string> = {
  お知らせ: "bg-blue-100 text-blue-700",
  実績: "bg-green-100 text-green-700",
  採用: "bg-purple-100 text-purple-700",
  イベント: "bg-orange-100 text-orange-700",
};

export default function Badge({ children, className = "" }: BadgeProps) {
  const colorClass =
    categoryColors[children as string] || "bg-gray-100 text-gray-700";

  return (
    <span
      className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${colorClass} ${className}`}
    >
      {children}
    </span>
  );
}
