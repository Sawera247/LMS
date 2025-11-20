import React from 'react'
import { useParams } from 'react-router-dom'
import SubOption from '../Components/SubOption'
import '../Style/style.css'

const optionsMap = {
  student: {
    title: 'Student',
    subOptions: [
      { text: 'Fees', link: '/student/fees' },
      { text: 'Registration', link: '/student/registration' },
      { text: 'Syllabus', link: '/student/syllabus' },
      { text: 'Exam Schedule', link: '/student/exam-schedule' },
    ],
  },
  teacher: {
    title: 'Teacher',
    subOptions: [
      { text: 'Registration', link: '/teacher/registration' },
      { text: 'Syllabus', link: '/teacher/syllabus' },
      { text: 'Exam Schedule', link: '/teacher/exam-schedule' },
      { text: 'Class List', link: '/teacher/class-list' },
    ],
  },
  manager: {
    title: 'Manager',
    subOptions: [
      { text: 'Student List', link: '/manager/student-list' },
      { text: 'Teacher List', link: '/manager/teacher-list' },
      { text: 'Subject List', link: '/manager/subject-list' },
      { text: 'Syllabus', link: '/manager/syllabus' },
      { text: 'Fees', link: '/manager/fees' },
      { text: 'Exam Time Table', link: '/manager/exam-timetable' },
    ],
  },
}

const OptionDetail = () => {
  const { role } = useParams()
  const option = optionsMap[role]

  if (!option) {
    return (
      <div className='p-8'>
        <h1 className='text-2xl font-bold text-primary'>Option not found</h1>
      </div>
    )
  }

  return (
    <div className='p-8 h-[90vh] flex flex-col items-center justify-center syriac'>
      <h1 className='text-3xl font-bold text-primary mb-4 text-center'>{option.title}</h1>
      <div className='flex flex-col gap-6 w-full max-w-md items-center'>
        {option.subOptions.map((sub) => (
          <SubOption key={sub.text} text={sub.text} link={sub.link} />
        ))}
      </div>
    </div>
  )
}

export default OptionDetail
