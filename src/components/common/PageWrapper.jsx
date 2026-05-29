const PageWrapper = ({ children }) => {
  return (
    <div className="min-h-screen bg-[#0F1115] text-white px-5 py-8 pb-32">
      {children}
    </div>
  );
};

export default PageWrapper;