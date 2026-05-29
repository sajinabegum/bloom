const Button = ({
  children,
  onClick,
  variant = "primary",
  type = "button",
  className = "",
  disabled = false,
  ...props
}) => {
  const variants = {
    primary: "bg-violet-500 hover:bg-violet-600 text-white",
    secondary: "bg-[#171A21] border border-white/10 text-slate-100 hover:border-white/20",
    gradient: "bg-gradient-to-r from-emerald-500 to-sky-500 text-white hover:brightness-110",
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`px-5 py-3 rounded-2xl font-medium transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-300 disabled:cursor-not-allowed disabled:opacity-60 ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
