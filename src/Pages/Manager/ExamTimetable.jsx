import React, { useState } from 'react';
import ExamSchedule from '../Student/ExamSchedule';

const ManagerExamTimetable = () => {
  return (
    <div className='p-8 flex flex-col items-center'>
      <ExamSchedule/>
    </div>
  );
};

export default ManagerExamTimetable;
