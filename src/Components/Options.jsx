import React from 'react';
import '../Style/style.css'

const Options = ({ text, onClick }) => {
  return (
    <div className="flex justify-center syriac">
      <button
        onClick={onClick}
        className='bg-primary text-light w-50 rounded-xl text-lg font-syriac p-3 hover:scale-101 transition-transform mx-auto block'
      >
        {text}
      </button>
    </div>
  );
};

export default Options;
