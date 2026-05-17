const STATUS_CONFIG: Record<string, { color: string; icon: string }> = {
  "Order Received": { color: "bg-blue-100 text-blue-700", icon: "📋" },
  Preparing: { color: "bg-yellow-100 text-yellow-700", icon: "👨‍🍳" },
  "Out for Delivery": { color: "bg-purple-100 text-purple-700", icon: "🛵" },
  Delivered: { color: "bg-green-100 text-green-700", icon: "✅" },
};

const ALL_STATUSES = ["Order Received", "Preparing", "Out for Delivery", "Delivered"];

export default function OrderStatusBadge({ status }: { status: string }) {
  const cfg = STATUS_CONFIG[status] ?? { color: "bg-gray-100 text-gray-700", icon: "❓" };
  const currentIdx = ALL_STATUSES.indexOf(status);

  return (
    <div className="w-full">
      {/* Badge */}
      <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-semibold ${cfg.color}`}>
        <span>{cfg.icon}</span>
        {status}
      </span>

      {/* Progress stepper */}
      <div className="mt-6 flex items-center gap-0">
        {ALL_STATUSES.map((s, idx) => {
          const isCompleted = idx < currentIdx;
          const isCurrent = idx === currentIdx;
          const sCfg = STATUS_CONFIG[s];

          return (
            <div key={s} className="flex items-center flex-1 last:flex-none">
              <div className="flex flex-col items-center gap-1">
                <div
                  className={`h-9 w-9 rounded-full flex items-center justify-center text-base border-2 transition-all duration-300 ${
                    isCompleted
                      ? "bg-orange-500 border-orange-500 text-white"
                      : isCurrent
                      ? "bg-orange-100 border-orange-500 text-orange-600"
                      : "bg-gray-100 border-gray-200 text-gray-400"
                  }`}
                >
                  {sCfg.icon}
                </div>
                <span
                  className={`text-xs font-medium whitespace-nowrap hidden sm:block ${
                    isCompleted || isCurrent ? "text-gray-800" : "text-gray-400"
                  }`}
                >
                  {s}
                </span>
              </div>
              {idx < ALL_STATUSES.length - 1 && (
                <div
                  className={`flex-1 h-1 mx-1 rounded-full transition-all duration-500 ${
                    isCompleted ? "bg-orange-500" : "bg-gray-200"
                  }`}
                />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
