import React from 'react';
import StudentForm from '../../Components/StudentForm';

const Fees = () => {
  return (
    <div className='p-8 flex flex-col items-center'>
      <h1 className='text-3xl font-bold text-primary mb-4 text-center'>Student Fees</h1>
      <p className='text-grayish text-center'>Fill and view your fees information here.</p>
      <StudentForm/>
    </div>
  );
};

export default Fees;
