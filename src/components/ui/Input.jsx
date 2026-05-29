const Input = ({ type = "text", placeholder, value, onChange, className = "", ...props }) => {
  return (
    <input
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      className={`w-full bg-[#0F1115] border border-white/10 rounded-2xl px-5 py-4 outline-none text-white transition focus:border-emerald-400/70 focus:ring-2 focus:ring-emerald-400/15 ${className}`}
      {...props}
    />
  );
};

export default Input;
