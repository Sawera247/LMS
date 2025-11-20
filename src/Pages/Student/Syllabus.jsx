import React, { useState } from 'react'
import '../../Style/style.css'

const Syllabus = () => {
  const [selectedClass, setSelectedClass] = useState(null)
  const [selectedGroup, setSelectedGroup] = useState(null)

  const classes = Array.from({ length: 10 }, (_, i) => i + 1)
  const groups = ['Bio', 'Computer', 'Commerce', 'Arts']

  const syllabusData = {
    1: { subjects: ['Math: 8 Exercises', 'English: 4 Chapters', 'Urdu: 7 Chapters', 'Science: Basics'] },
    2: { subjects: ['Math: 10 Exercises', 'English: 6 Chapters', 'Urdu: 8 Chapters', 'Science: Nature & Life'] },
    3: { subjects: ['Math: 12 Exercises', 'English: 8 Chapters', 'Urdu: 10 Chapters', 'Science: Properties of Matter'] },
    4: { subjects: ['Math: 15 Exercises', 'English: 10 Chapters', 'Urdu: 12 Chapters', 'Science: Living Things'] },
    5: { subjects: ['Math: 18 Exercises', 'English: 12 Chapters', 'Urdu: 14 Chapters', 'Science: Forces & Motion'] },
    6: { subjects: ['Math: 20 Exercises', 'English: 14 Chapters', 'Urdu: 16 Chapters', 'Science: Energy & Waves'] },
    7: { subjects: ['Math: 22 Exercises', 'English: 16 Chapters', 'Urdu: 18 Chapters', 'Science: Ecology & Evolution'] },
    8: { subjects: ['Math: 24 Exercises', 'English: 18 Chapters', 'Urdu: 20 Chapters', 'Chemistry: Basic Concepts', 'Physics: Motion & Forces'] },
    9: {
      Bio: { subjects: ['Biology: 8 Chapters', 'Chemistry: 12 Chapters', 'Physics: 10 Chapters', 'Math: 20 Exercises', 'English: 12 Chapters', 'Urdu: 15 Chapters'] },
      Computer: { subjects: ['Computer Science: Programming Basics', 'Math: 20 Exercises', 'English: 12 Chapters', 'Urdu: 15 Chapters', 'Information Technology: Database Concepts'] },
      Commerce: { subjects: ['Accounting: 10 Chapters', 'Economics: 12 Chapters', 'Business Studies: 8 Chapters', 'Math: 20 Exercises', 'English: 12 Chapters', 'Urdu: 15 Chapters'] },
      Arts: { subjects: ['History: 15 Chapters', 'Geography: 12 Chapters', 'Civics: 10 Chapters', 'Math: 20 Exercises', 'English: 12 Chapters', 'Urdu: 15 Chapters'] }
    },
    10: {
      Bio: { subjects: ['Biology: 10 Chapters', 'Chemistry: 14 Chapters', 'Physics: 12 Chapters', 'Math: 25 Exercises', 'English: 14 Chapters', 'Urdu: 18 Chapters'] },
      Computer: { subjects: ['Computer Science: Advanced Programming', 'Math: 25 Exercises', 'English: 14 Chapters', 'Urdu: 18 Chapters', 'Information Technology: Networks'] },
      Commerce: { subjects: ['Accounting: 12 Chapters', 'Economics: 14 Chapters', 'Business Studies: 10 Chapters', 'Math: 25 Exercises', 'English: 14 Chapters', 'Urdu: 18 Chapters'] },
      Arts: { subjects: ['History: 18 Chapters', 'Geography: 14 Chapters', 'Civics: 12 Chapters', 'Math: 25 Exercises', 'English: 14 Chapters', 'Urdu: 18 Chapters'] }
    }
  }

  const getSyllabus = () => {
    if (!selectedClass) return null
    if (selectedClass <= 8) return syllabusData[selectedClass]
    if (selectedClass >= 9 && selectedGroup) return syllabusData[selectedClass][selectedGroup]
    return null
  }

  const syllabus = getSyllabus()

  return (
    <div className='p-8 flex flex-col items-center syriac'>
      <h1 className='text-3xl font-bold text-primary mb-6 text-center'>Syllabus</h1>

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

      {syllabus && (
        <div className='w-full max-w-2xl bg-light p-6 rounded-lg border border-grayish'>
          <h2 className='text-2xl font-bold text-primary mb-4 text-center'>Class {selectedClass}{selectedGroup ? ` - ${selectedGroup}` : ''}</h2>
          <div className='space-y-2'>
            {syllabus.subjects.map((subject, idx) => (
              <div key={idx} className='p-3 bg-soft rounded border-l-4 border-primary'>
                <p className='text-primary font-semibold'>{subject}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {selectedClass && !syllabus && (
        <div className='w-full max-w-2xl bg-light p-6 rounded-lg border border-grayish text-center'>
          <p className='text-grayish'>Please select a group to view syllabus.</p>
        </div>
      )}
    </div>
  )
}

export default Syllabus

