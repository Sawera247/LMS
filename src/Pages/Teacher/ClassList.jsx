import React, { useState } from 'react'
import '../../Style/style.css'

const ClassList = () => {
  const [selectedClass, setSelectedClass] = useState(null)
  const [selectedGroup, setSelectedGroup] = useState(null)

  const classes = Array.from({ length: 10 }, (_, i) => i + 1)
  const groups = ['Bio', 'Computer', 'Commerce', 'Arts']

  const names = [
    "Ali", "Ayesha", "Bilal", "Fatima", "Hassan", "Hina", "Imran", "Kiran",
    "Muhammad", "Sara", "Zain", "Sana", "Owais", "Noor", "Tariq", "Amina",
    "Usman", "Rabia", "Shahid", "Mariam", "Adil", "Huma", "Faraz", "Laila"
  ]

  // Generate 10 students with names and roll numbers
  const makeStudents = (prefix) => {
    return Array.from({ length: 10 }, (_, i) => ({
      name: names[i % names.length],
      roll: `${prefix}${i + 1}`
    }))
  }

  // Full student data for all classes
  const studentData = {
    1: makeStudents(101),
    2: makeStudents(201),
    3: makeStudents(301),
    4: makeStudents(401),
    5: makeStudents(501),
    6: makeStudents(601),
    7: makeStudents(701),
    8: makeStudents(801),
    9: {
      Bio: makeStudents('9B0'),
      Computer: makeStudents('9C0'),
      Commerce: makeStudents('9M0'),
      Arts: makeStudents('9A0'),
    },
    10: {
      Bio: makeStudents('10B'),
      Computer: makeStudents('10C'),
      Commerce: makeStudents('10M'),
      Arts: makeStudents('10A'),
    }
  }

  // Get the student list based on selected class/group
  const getList = () => {
    if (!selectedClass) return null
    if (selectedClass <= 8) return studentData[selectedClass]
    if (selectedClass >= 9 && selectedGroup) return studentData[selectedClass][selectedGroup]
    return null
  }

  const list = getList()

  return (
    <div className='p-8 flex flex-col items-center syriac'>
      <h1 className='text-3xl font-bold text-primary mb-6 text-center'>Class List</h1>

      {/* Class buttons */}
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

      {/* Group buttons for 9 and 10 */}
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

      {/* Student Table */}
      {list && (
        <div className='w-full max-w-2xl bg-light p-6 rounded-lg border border-grayish'>
          <h2 className='text-2xl font-bold text-primary mb-4 text-center'>
            Class {selectedClass}{selectedGroup ? ` – ${selectedGroup}` : ''}
          </h2>

          <table className='w-full border-collapse'>
            <thead>
              <tr className='bg-primary text-light'>
                <th className='border border-grayish p-3 text-left'>Name</th>
                <th className='border border-grayish p-3 text-left'>Roll Number</th>
              </tr>
            </thead>

            <tbody>
              {list.map((stu, idx) => (
                <tr key={idx} className={idx % 2 === 0 ? 'bg-soft' : 'bg-light'}>
                  <td className='border border-grayish p-3 text-primary font-semibold'>
                    {stu.name}
                  </td>
                  <td className='border border-grayish p-3 text-grayish'>{stu.roll}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {selectedClass && !list && (
        <div className='w-full max-w-2xl bg-light p-6 rounded-lg border border-grayish text-center'>
          <p className='text-grayish'>Please select a group to view student list.</p>
        </div>
      )}
    </div>
  )
}

export default ClassList
