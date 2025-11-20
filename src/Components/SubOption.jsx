import React from 'react';
import { useNavigate } from 'react-router-dom';

const SubOption = ({ text, link }) => {
  const navigate = useNavigate();

  return (
    <button
      onClick={() => navigate(link)}
      className='bg-primary text-light w-50 rounded-xl text-lg font-syriac p-3 hover:scale-105 transition-transform mx-auto block'
    >
      {text}
    </button>
  );
};

export default SubOption;
