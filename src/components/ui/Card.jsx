const Card = ({ children, className = "" }) => {
  return (
    <div className={`bg-[#171A21]/80 backdrop-blur-xl border border-white/10 rounded-3xl p-5 ${className}`}>
      {children}
    </div>
  );
};

export default Card;