import React from 'react';
import Options from '../Components/Options';
import { useNavigate } from 'react-router-dom';

const Option = () => {
  const navigate = useNavigate();

  const mainOptions = [
    { text: 'Student', key: 'student' },
    { text: 'Teacher', key: 'teacher' },
    { text: 'Manager', key: 'manager' },
  ];

  return (
    <div className='flex flex-col items-center gap-6 justify-center h-[90vh]'>
      <h1 className='text-3xl font-bold text-primary mb-6 text-center syriac'>What's Your Role?</h1>
      {mainOptions.map((opt) => (
        <div key={opt.key}>
          <Options
            text={opt.text}
            onClick={() => navigate(`/option/${opt.key}`)}
          />
        </div>
      ))}
    </div>
  );
};

export default Option;
