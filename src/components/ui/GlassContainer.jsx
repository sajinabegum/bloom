const GlassContainer = ({ children }) => {
  return (
    <div className="bg-[#171A21]/70 backdrop-blur-2xl border border-white/10 rounded-3xl p-6">
      {children}
    </div>
  );
};

export default GlassContainer;