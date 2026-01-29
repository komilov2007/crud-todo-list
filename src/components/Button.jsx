const Button = ({ children, extraStyle = '', onClick }) => {
  return (
    <button
      onClick={onClick}
      className={`px-3 py-1 text-sm rounded-lg bg-yellow-100 text-yellow-600 hover:bg-yellow-200 transition ${extraStyle}`}
    >
      {children}
    </button>
  );
};

export default Button;
