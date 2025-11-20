import React, { useState } from 'react'
import '../../Style/style.css'

const StudentList = () => {
  const [search, setSearch] = useState("")

  const names = [
    "Ali", "Ayesha", "Bilal", "Fatima", "Hassan", "Hina", "Imran", "Kiran",
    "Muhammad", "Sara", "Zain", "Sana", "Owais", "Noor", "Tariq", "Mariam",
    "Usman", "Rabia", "Shahid", "Amina", "Adil", "Huma", "Faraz", "Laila"
  ]

  const makeStudents = (prefix, cls) => {
    return Array.from({ length: 10 }, (_, i) => ({
      name: names[i % names.length],
      roll: `${prefix}${i + 1}`,
      class: cls
    }))
  }

  const allStudents = [
    ...makeStudents(101, 1),
    ...makeStudents(201, 2),
    ...makeStudents(301, 3),
    ...makeStudents(401, 4),
    ...makeStudents(501, 5),
    ...makeStudents(601, 6),
    ...makeStudents(701, 7),
    ...makeStudents(801, 8),

    ...makeStudents("9B0", "9 – Bio"),
    ...makeStudents("9C0", "9 – Computer"),
    ...makeStudents("9M0", "9 – Commerce"),
    ...makeStudents("9A0", "9 – Arts"),

    ...makeStudents("10B", "10 – Bio"),
    ...makeStudents("10C", "10 – Computer"),
    ...makeStudents("10M", "10 – Commerce"),
    ...makeStudents("10A", "10 – Arts"),
  ]

  // filtering logic
  const filtered = allStudents.filter((stu) => {
    const q = search.toLowerCase()
    return (
      stu.name.toLowerCase().includes(q) ||
      stu.roll.toLowerCase().includes(q) ||
      String(stu.class).toLowerCase().includes(q)
    )
  })

  return (
    <div className="p-8 flex flex-col items-center syriac">
      <h1 className="text-3xl font-bold text-primary mb-6 text-center">
        Student List
      </h1>

      {/* Search Bar */}
      <input
        type="text"
        placeholder="Search by name, roll no, or class..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full max-w-4xl mb-6 p-3 border border-grayish rounded-lg bg-light text-primary"
      />

      <div className="w-full max-w-4xl bg-light p-6 rounded-lg border border-grayish">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-primary text-light">
              <th className="border border-grayish p-3 text-left">Full Name</th>
              <th className="border border-grayish p-3 text-left">Roll Number</th>
              <th className="border border-grayish p-3 text-left">Class</th>
            </tr>
          </thead>

          <tbody>
            {filtered.map((stu, i) => (
              <tr key={i} className={i % 2 === 0 ? "bg-soft" : "bg-light"}>
                <td className="border border-grayish p-3 text-primary font-semibold">
                  {stu.name}
                </td>
                <td className="border border-grayish p-3 text-grayish">
                  {stu.roll}
                </td>
                <td className="border border-grayish p-3 text-grayish">
                  {stu.class}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {filtered.length === 0 && (
          <p className="text-center text-grayish mt-4">
            No matching students found.
          </p>
        )}
      </div>
    </div>
  )
}

export default StudentList
