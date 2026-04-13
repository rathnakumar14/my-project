import { useState } from 'react';

export default function Button({ label, onClick }) {
  const [isActive, setIsActive] = useState(false);

  const handleClick = () => {
    setIsActive(!isActive);
    if (onClick) onClick();
  };

  return (
    <button
      onClick={handleClick}
      className={`px-8 py-3 rounded-full text-white font-bold shadow-lg transition-all duration-300 transform active:scale-95 ${
        isActive 
          ? 'bg-green-600' 
          : 'bg-blue-600 hover:bg-green-500'
      }`}
    >
      {label}
    </button>
  );
}