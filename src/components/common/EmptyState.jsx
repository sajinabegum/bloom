const EmptyState = ({ title, subtitle, emoji = "🌱" }) => {
  return (
    <div className="flex flex-col items-center justify-center text-center py-24">
      <div className="text-7xl mb-6">{emoji}</div>
      <h2 className="text-3xl font-bold">{title}</h2>
      <p className="text-gray-400 mt-3 max-w-sm">{subtitle}</p>
    </div>
  );
};

export default EmptyState;