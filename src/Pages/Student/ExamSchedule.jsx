import React, { useState } from 'react'
import '../../Style/style.css'

const ExamSchedule = () => {
  const [selectedClass, setSelectedClass] = useState(null)
  const [selectedGroup, setSelectedGroup] = useState(null)

  const classes = Array.from({ length: 10 }, (_, i) => i + 1)
  const groups = ['Bio', 'Computer', 'Commerce', 'Arts']

  const getDay = (dateStr) => {
    const date = new Date(dateStr + 'T00:00:00')
    return date.toLocaleDateString('en-US', { weekday: 'long' })
  }

  const formatDate = (dateStr) => {
    if (!dateStr) return ''
    const parts = dateStr.split('-')
    if (parts.length !== 3) return dateStr
    const [year, month, day] = parts
    return `${day}-${month}-${year}`
  }

  const examScheduleData = {
    1: { exams: [
      { subject: 'Math', date: '2025-02-10' },
      { subject: 'English', date: '2025-02-12' },
      { subject: 'Urdu', date: '2025-02-14' },
      { subject: 'Science', date: '2025-02-16' }
    ]},
    2: { exams: [
      { subject: 'Math', date: '2024-12-10', time: '09:00 AM - 12:00 PM' },
      { subject: 'English', date: '2024-12-12', time: '09:00 AM - 11:30 AM' },
      { subject: 'Urdu', date: '2024-12-14', time: '01:00 PM - 03:00 PM' },
      { subject: 'Science', date: '2024-12-16', time: '09:00 AM - 12:00 PM' }
    ]},
    3: { exams: [
      { subject: 'Math', date: '2024-12-18', time: '09:00 AM - 12:00 PM' },
      { subject: 'English', date: '2024-12-20', time: '09:00 AM - 11:30 AM' },
      { subject: 'Urdu', date: '2024-12-22', time: '01:00 PM - 03:00 PM' },
      { subject: 'Science', date: '2024-12-24', time: '09:00 AM - 12:00 PM' }
    ]},
    4: { exams: [
      { subject: 'Math', date: '2024-12-18', time: '09:00 AM - 12:00 PM' },
      { subject: 'English', date: '2024-12-20', time: '09:00 AM - 11:30 AM' },
      { subject: 'Urdu', date: '2024-12-22', time: '01:00 PM - 03:00 PM' },
      { subject: 'Science', date: '2024-12-24', time: '09:00 AM - 12:00 PM' }
    ]},
    5: { exams: [
      { subject: 'Math', date: '2024-12-26', time: '09:00 AM - 12:00 PM' },
      { subject: 'English', date: '2024-12-28', time: '09:00 AM - 11:30 AM' },
      { subject: 'Urdu', date: '2025-01-02', time: '01:00 PM - 03:00 PM' },
      { subject: 'Science', date: '2025-01-04', time: '09:00 AM - 12:00 PM' }
    ]},
    6: { exams: [
      { subject: 'Math', date: '2024-12-26', time: '09:00 AM - 12:00 PM' },
      { subject: 'English', date: '2024-12-28', time: '09:00 AM - 11:30 AM' },
      { subject: 'Urdu', date: '2025-01-02', time: '01:00 PM - 03:00 PM' },
      { subject: 'Science', date: '2025-01-04', time: '09:00 AM - 12:00 PM' }
    ]},
    7: { exams: [
      { subject: 'Math', date: '2025-01-06', time: '09:00 AM - 12:00 PM' },
      { subject: 'English', date: '2025-01-08', time: '09:00 AM - 11:30 AM' },
      { subject: 'Urdu', date: '2025-01-10', time: '01:00 PM - 03:00 PM' },
      { subject: 'Science', date: '2025-01-12', time: '09:00 AM - 12:00 PM' }
    ]},
    8: { exams: [
      { subject: 'Math', date: '2025-01-06', time: '09:00 AM - 12:00 PM' },
      { subject: 'English', date: '2025-01-08', time: '09:00 AM - 11:30 AM' },
      { subject: 'Urdu', date: '2025-01-10', time: '01:00 PM - 03:00 PM' },
      { subject: 'Chemistry', date: '2025-01-12', time: '09:00 AM - 12:00 PM' },
      { subject: 'Physics', date: '2025-01-14', time: '01:00 PM - 04:00 PM' }
    ]},
    9: {
      Bio: { exams: [
        { subject: 'Biology', date: '2025-01-20', time: '09:00 AM - 12:00 PM' },
        { subject: 'Chemistry', date: '2025-01-22', time: '09:00 AM - 12:00 PM' },
        { subject: 'Physics', date: '2025-01-24', time: '01:00 PM - 04:00 PM' },
        { subject: 'Math', date: '2025-01-26', time: '09:00 AM - 12:00 PM' },
        { subject: 'English', date: '2025-01-28', time: '09:00 AM - 11:30 AM' }
      ]},
      Computer: { exams: [
        { subject: 'Computer Science', date: '2025-01-20', time: '09:00 AM - 12:00 PM' },
        { subject: 'Math', date: '2025-01-22', time: '09:00 AM - 12:00 PM' },
        { subject: 'English', date: '2025-01-24', time: '09:00 AM - 11:30 AM' },
        { subject: 'IT', date: '2025-01-26', time: '01:00 PM - 03:00 PM' }
      ]},
      Commerce: { exams: [
        { subject: 'Accounting', date: '2025-01-20', time: '09:00 AM - 12:00 PM' },
        { subject: 'Economics', date: '2025-01-22', time: '09:00 AM - 12:00 PM' },
        { subject: 'Business', date: '2025-01-24', time: '09:00 AM - 12:00 PM' },
        { subject: 'Math', date: '2025-01-26', time: '01:00 PM - 04:00 PM' }
      ]},
      Arts: { exams: [
        { subject: 'History', date: '2025-01-20', time: '09:00 AM - 12:00 PM' },
        { subject: 'Geography', date: '2025-01-22', time: '09:00 AM - 12:00 PM' },
        { subject: 'Civics', date: '2025-01-24', time: '09:00 AM - 12:00 PM' },
        { subject: 'English', date: '2025-01-26', time: '09:00 AM - 11:30 AM' }
      ]},
    },
    10: {
      Bio: { exams: [
        { subject: 'Biology', date: '2025-02-10', time: '09:00 AM - 12:00 PM' },
        { subject: 'Chemistry', date: '2025-02-12', time: '09:00 AM - 12:00 PM' },
        { subject: 'Physics', date: '2025-02-14', time: '01:00 PM - 04:00 PM' },
        { subject: 'Math', date: '2025-02-16', time: '09:00 AM - 12:00 PM' }
      ]},
      Computer: { exams: [
        { subject: 'Computer Science', date: '2025-02-10', time: '09:00 AM - 12:00 PM' },
        { subject: 'Math', date: '2025-02-12', time: '09:00 AM - 12:00 PM' },
        { subject: 'IT', date: '2025-02-14', time: '01:00 PM - 03:00 PM' }
      ]},
      Commerce: { exams: [
        { subject: 'Accounting', date: '2025-02-10', time: '09:00 AM - 12:00 PM' },
        { subject: 'Economics', date: '2025-02-12', time: '09:00 AM - 12:00 PM' },
        { subject: 'Business', date: '2025-02-14', time: '09:00 AM - 12:00 PM' }
      ]},
      Arts: { exams: [
        { subject: 'History', date: '2025-02-10', time: '09:00 AM - 12:00 PM' },
        { subject: 'Geography', date: '2025-02-12', time: '09:00 AM - 12:00 PM' },
        { subject: 'Civics', date: '2025-02-14', time: '09:00 AM - 12:00 PM' }
      ]},
    }
  }

  const getSchedule = () => {
    if (!selectedClass) return null
    if (selectedClass <= 8) return examScheduleData[selectedClass]
    if (selectedClass >= 9 && selectedGroup) return examScheduleData[selectedClass][selectedGroup]
    return null
  }

  const schedule = getSchedule()

  return (
    <div className='p-8 flex flex-col items-center syriac'>
      <h1 className='text-3xl font-bold text-primary mb-6 text-center'>Exam Schedule</h1>

      <div className='flex flex-wrap gap-2 justify-center mb-6'>
        {classes.map((cls) => (
          <button
            key={cls}
            onClick={() => {
              setSelectedClass(cls)
              setSelectedGroup(null)
            }}
            className={`px-3 py-2 rounded-lg transition ${
              selectedClass === cls
                ? 'bg-primary text-light'
                : 'bg-light border border-grayish text-primary'
            }`}
          >
            Class {cls}
          </button>
        ))}
      </div>

      {(selectedClass === 9 || selectedClass === 10) && (
        <div className='flex flex-wrap gap-2 justify-center mb-6'>
          {groups.map((grp) => (
            <button
              key={grp}
              onClick={() => setSelectedGroup(grp)}
              className={`px-3 py-2 rounded-lg transition ${
                selectedGroup === grp
                  ? 'bg-primary text-light'
                  : 'bg-light border border-grayish text-primary'
              }`}
            >
              {grp}
            </button>
          ))}
        </div>
      )}

      {schedule && (
        <div className='w-full max-w-2xl bg-light p-6 rounded-lg border border-grayish'>
          <h2 className='text-2xl font-bold text-primary mb-4 text-center'>Class {selectedClass}{selectedGroup ? ` - ${selectedGroup}` : ''}</h2>
          <table className='w-full border-collapse'>
            <thead>
              <tr className='bg-primary text-light'>
                <th className='border border-grayish p-3 text-left'>Subject</th>
                <th className='border border-grayish p-3 text-left'>Date</th>
                <th className='border border-grayish p-3 text-left'>Day</th>
              </tr>
            </thead>
            <tbody>
              {schedule.exams.map((exam, idx) => (
                <tr key={idx} className={idx % 2 === 0 ? 'bg-soft' : 'bg-light'}>
                  <td className='border border-grayish p-3 text-primary font-semibold'>{exam.subject}</td>
                  <td className='border border-grayish p-3 text-grayish'>{formatDate(exam.date)}</td>
                  <td className='border border-grayish p-3 text-grayish'>{getDay(exam.date)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {selectedClass && !schedule && (
        <div className='w-full max-w-2xl bg-light p-6 rounded-lg border border-grayish text-center'>
          <p className='text-grayish'>Please select a group to view exam schedule.</p>
        </div>
      )}
    </div>
  )
}

export default ExamSchedule

