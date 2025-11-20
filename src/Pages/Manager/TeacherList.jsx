import React, { useState } from 'react'
import '../../Style/style.css'

const TeacherList = () => {
  const [search, setSearch] = useState("")

  const teacherNames = [
    "Sir Ahmed", "Miss Ayesha", "Sir Bilal", "Miss Fatima", "Sir Hassan", "Miss Hina",
    "Sir Imran", "Miss Kiran", "Sir Tariq", "Miss Noor", "Sir Zain", "Miss Mariam",
    "Sir Usman", "Miss Rabia", "Sir Shahid", "Miss Amina", "Sir Adil", "Miss Huma",
    "Sir Faraz", "Miss Laila"
  ]

  const subjects = [
    "Math",
    "English",
    "Urdu",
    "Science",
    "Computer",
    "Islamiat",
    "History",
    "Geography",
    "Physics",
    "Chemistry",
    "Biology"
  ]

  const classes = [
    "1", "2", "3", "4", "5",
    "6", "7", "8", "9 – Bio", "9 – Computer", "9 – Commerce", "9 – Arts",
    "10 – Bio", "10 – Computer", "10 – Commerce", "10 – Arts"
  ]

  // generate random teacher data
  const makeTeachers = () => {
    return Array.from({ length: 40 }, (_, i) => ({
      name: teacherNames[i % teacherNames.length],
      subject: subjects[i % subjects.length],
      classes: `${classes[i % classes.length]}, ${classes[(i + 3) % classes.length]}`
    }))
  }

  const allTeachers = makeTeachers()

  // filtering logic
  const filtered = allTeachers.filter((t) => {
    const q = search.toLowerCase()
    return (
      t.name.toLowerCase().includes(q) ||
      t.subject.toLowerCase().includes(q) ||
      t.classes.toLowerCase().includes(q)
    )
  })

  return (
    <div className="p-8 flex flex-col items-center syriac">
      <h1 className="text-3xl font-bold text-primary mb-6 text-center">
        Teacher List
      </h1>

      {/* Search Bar */}
      <input
        type="text"
        placeholder="Search by name, subject, or class..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full max-w-4xl mb-6 p-3 border border-grayish rounded-lg bg-light text-primary"
      />

      <div className="w-full max-w-4xl bg-light p-6 rounded-lg border border-grayish">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-primary text-light">
              <th className="border border-grayish p-3 text-left">Teacher Name</th>
              <th className="border border-grayish p-3 text-left">Subject</th>
              <th className="border border-grayish p-3 text-left">Classes</th>
            </tr>
          </thead>

          <tbody>
            {filtered.map((t, i) => (
              <tr key={i} className={i % 2 === 0 ? "bg-soft" : "bg-light"}>
                <td className="border border-grayish p-3 text-primary font-semibold">
                  {t.name}
                </td>
                <td className="border border-grayish p-3 text-grayish">
                  {t.subject}
                </td>
                <td className="border border-grayish p-3 text-grayish">
                  {t.classes}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {filtered.length === 0 && (
          <p className="text-center text-grayish mt-4">
            No matching teachers found.
          </p>
        )}
      </div>
    </div>
  )
}

export default TeacherList
