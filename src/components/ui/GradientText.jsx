const GradientText = ({ children }) => {
  return (
    <h1 className="bg-gradient-to-r from-purple-500 to-blue-500 bg-clip-text text-transparent font-bold">
      {children}
    </h1>
  );
};

export default GradientText;