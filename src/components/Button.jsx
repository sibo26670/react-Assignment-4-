function Button({ title, bgColor, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`${bgColor} text-white px-4 py-2 rounded cursor-pointer`}
    >
      {title}
    </button>
  );
}

export default Button;
