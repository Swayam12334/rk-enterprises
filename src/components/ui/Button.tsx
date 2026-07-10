type ButtonProps = {
  children: React.ReactNode;
  onClick?: () => void;
};

function Button({ children, onClick }: ButtonProps) {
  return (
    <button
      onClick={onClick}
      className="bg-blue-700 hover:bg-blue-800 transition-all duration-300 text-white px-6 py-3 rounded-lg font-medium"
    >
      {children}
    </button>
  );
}

export default Button;