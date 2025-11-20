import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import '../../Style/style.css'

const TeacherRegistration = () => {
  const navigate = useNavigate()

  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [subject, setSubject] = useState('')
  const [qualifications, setQualifications] = useState('')
  const [experience, setExperience] = useState('')
  const [department, setDepartment] = useState('')
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const subjects = ['Math', 'English', 'Urdu', 'Science', 'Chemistry', 'Physics', 'Biology', 'Computer Science', 'History', 'Geography', 'Civics']
  const departments = ['Science', 'Arts', 'Commerce', 'Technology']

  const validate = () => {
    const err = {}
    if (!fullName.trim()) err.fullName = 'Full name is required.'
    if (!email) err.email = 'Email is required.'
    else if (!/^\S+@\S+\.\S+$/.test(email)) err.email = 'Invalid email.'
    if (!phone) err.phone = 'Phone number is required.'
    else if (!/^\d{10,}$/.test(phone.replace(/\D/g, ''))) err.phone = 'Phone must have at least 10 digits.'
    if (!subject) err.subject = 'Please select subject.'
    if (!qualifications.trim()) err.qualifications = 'Qualifications are required.'
    if (!experience || Number(experience) < 0) err.experience = 'Please enter valid experience.'
    if (!department) err.department = 'Please select department.'
    setErrors(err)
    return Object.keys(err).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!validate()) return
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="p-8 flex flex-col items-center syriac">
        <h1 className="text-3xl font-bold text-primary mb-4 text-center">Registration Submitted</h1>
        <div className="w-full max-w-md bg-light p-6 rounded-lg border border-grayish">
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="font-semibold text-grayish">Full Name</span>
              <span className="text-primary">{fullName}</span>
            </div>
            <div className="flex justify-between">
              <span className="font-semibold text-grayish">Email</span>
              <span className="text-primary text-sm">{email}</span>
            </div>
            <div className="flex justify-between">
              <span className="font-semibold text-grayish">Phone</span>
              <span className="text-primary">{phone}</span>
            </div>
            <div className="flex justify-between">
              <span className="font-semibold text-grayish">Subject</span>
              <span className="text-primary">{subject}</span>
            </div>
            <div className="flex justify-between">
              <span className="font-semibold text-grayish">Qualifications</span>
              <span className="text-primary text-sm">{qualifications}</span>
            </div>
            <div className="flex justify-between">
              <span className="font-semibold text-grayish">Experience (Years)</span>
              <span className="text-primary">{experience}</span>
            </div>
            <div className="flex justify-between">
              <span className="font-semibold text-grayish">Department</span>
              <span className="text-primary">{department}</span>
            </div>
          </div>

          <div className="mt-6 flex gap-3">
            <button
              onClick={() => navigate('/option')}
              className="px-4 py-2 bg-primary text-light rounded-lg"
            >
              Back to Home
            </button>
            <button
              onClick={() => setSubmitted(false)}
              className="px-4 py-2 bg-light border border-primary text-primary rounded-lg"
            >
              Edit
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="p-8 flex flex-col items-center syriac">
      <h1 className="text-3xl font-bold text-primary mb-4 text-center">Teacher Registration</h1>
      <form onSubmit={handleSubmit} className="w-full max-w-md space-y-4">
        <div>
          <input
            type="text"
            placeholder="Full Name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className="w-full p-3 border border-grayish rounded"
          />
          {errors.fullName && <p className="text-red-500 text-sm">{errors.fullName}</p>}
        </div>

        <div>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-3 border border-grayish rounded"
          />
          {errors.email && <p className="text-red-500 text-sm">{errors.email}</p>}
        </div>

        <div>
          <input
            type="tel"
            placeholder="Phone Number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full p-3 border border-grayish rounded"
          />
          {errors.phone && <p className="text-red-500 text-sm">{errors.phone}</p>}
        </div>

        <div>
          <select
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className="w-full p-3 border border-grayish rounded text-grayish"
          >
            <option value="">Select Subject</option>
            {subjects.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
          {errors.subject && <p className="text-red-500 text-sm">{errors.subject}</p>}
        </div>

        <div>
          <input
            type="text"
            placeholder="Qualifications (e.g., B.S. Physics, M.A. Mathematics)"
            value={qualifications}
            onChange={(e) => setQualifications(e.target.value)}
            className="w-full p-3 border border-grayish rounded"
          />
          {errors.qualifications && <p className="text-red-500 text-sm">{errors.qualifications}</p>}
        </div>

        <div>
          <input
            type="number"
            placeholder="Years of Experience"
            value={experience}
            onChange={(e) => setExperience(e.target.value)}
            className="w-full p-3 border border-grayish rounded"
          />
          {errors.experience && <p className="text-red-500 text-sm">{errors.experience}</p>}
        </div>

        <div>
          <select
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
            className="w-full p-3 border border-grayish rounded text-grayish"
          >
            <option value="">Select Department</option>
            {departments.map((d) => (
              <option key={d} value={d}>{d}</option>
            ))}
          </select>
          {errors.department && <p className="text-red-500 text-sm">{errors.department}</p>}
        </div>

        <div className="flex gap-3">
          <button type="submit" className="flex-1 p-3 bg-primary text-light rounded-lg">Submit</button>
          <button type="button" onClick={() => navigate('/option')} className="flex-1 p-3 bg-light border border-primary text-primary rounded-lg">Cancel</button>
        </div>
      </form>
    </div>
  )
}

export default TeacherRegistration

