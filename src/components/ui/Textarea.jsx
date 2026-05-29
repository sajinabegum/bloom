const Textarea = ({ placeholder, value, onChange, className = "", ...props }) => {
  return (
    <textarea
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      className={`min-h-[200px] w-full resize-none rounded-3xl border border-white/10 bg-[#0F1115] p-5 text-white outline-none transition focus:border-emerald-400/70 focus:ring-2 focus:ring-emerald-400/15 ${className}`}
      {...props}
    />
  );
};

export default Textarea;
