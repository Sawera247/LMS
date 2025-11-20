import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import '../../Style/style.css'

const Registration = () => {
  const navigate = useNavigate()

  const [fullName, setFullName] = useState('')
  const [studentClass, setStudentClass] = useState('')
  const [group, setGroup] = useState('')
  const [age, setAge] = useState('')
  const [dob, setDob] = useState('')
  const [email, setEmail] = useState('')
  const [gender, setGender] = useState('')
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const classes = Array.from({ length: 10 }, (_, i) => i + 1)

  const validate = () => {
    const err = {}
    if (!fullName.trim()) err.fullName = 'Full name is required.'
    if (!studentClass) err.studentClass = 'Please select class.'
    if ((studentClass === '9' || studentClass === '10') && !group) err.group = 'Please select group.'
    if (!age || Number(age) <= 0) err.age = 'Please enter a valid age.'
    if (!dob) err.dob = 'Please select date of birth.'
    if (!email) err.email = 'Email is required.'
    else if (!/^\S+@\S+\.\S+$/.test(email)) err.email = 'Invalid email.'
    if (!gender) err.gender = 'Please select gender.'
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
              <span className="font-semibold text-grayish">Class</span>
              <span className="text-primary">{studentClass}</span>
            </div>
            {(studentClass === '9' || studentClass === '10') && (
              <div className="flex justify-between">
                <span className="font-semibold text-grayish">Group</span>
                <span className="text-primary">{group}</span>
              </div>
            )}
            <div className="flex justify-between">
              <span className="font-semibold text-grayish">Age</span>
              <span className="text-primary">{age}</span>
            </div>
            <div className="flex justify-between">
              <span className="font-semibold text-grayish">Date of Birth</span>
              <span className="text-primary">{dob}</span>
            </div>
            <div className="flex justify-between">
              <span className="font-semibold text-grayish">Email</span>
              <span className="text-primary">{email}</span>
            </div>
            <div className="flex justify-between">
              <span className="font-semibold text-grayish">Gender</span>
              <span className="text-primary">{gender}</span>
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
      <h1 className="text-3xl font-bold text-primary mb-4 text-center">Student Registration</h1>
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
          <select
            value={studentClass}
            onChange={(e) => setStudentClass(e.target.value)}
            className="w-full p-3 border border-grayish rounded text-grayish"
          >
            <option value="">Select Class</option>
            {classes.map((c) => (
              <option key={c} value={String(c)}>{c}</option>
            ))}
          </select>
          {errors.studentClass && <p className="text-red-500 text-sm">{errors.studentClass}</p>}
        </div>

        {(studentClass === '9' || studentClass === '10') && (
          <div>
            <select value={group} onChange={(e) => setGroup(e.target.value)} className="w-full p-3 border border-grayish rounded text-grayish">
              <option value="">Select Group</option>
              <option value="Science">Science</option>
              <option value="General">General</option>
            </select>
            {errors.group && <p className="text-red-500 text-sm">{errors.group}</p>}
          </div>
        )}

        <div>
          <input
            type="number"
            placeholder="Age"
            value={age}
            onChange={(e) => setAge(e.target.value)}
            className="w-full p-3 border border-grayish rounded"
          />
          {errors.age && <p className="text-red-500 text-sm">{errors.age}</p>}
        </div>

        <div>
          <input
            type="date"
            value={dob}
            onChange={(e) => setDob(e.target.value)}
            className="w-full p-3 border border-grayish rounded"
          />
          {errors.dob && <p className="text-red-500 text-sm">{errors.dob}</p>}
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

        <div className="flex gap-4 items-center">
          <label className="flex items-center gap-2"><input type="radio" name="gender" value="Male" checked={gender==='Male'} onChange={(e)=>setGender(e.target.value)} /> Male</label>
          <label className="flex items-center gap-2"><input type="radio" name="gender" value="Female" checked={gender==='Female'} onChange={(e)=>setGender(e.target.value)} /> Female</label>
          <label className="flex items-center gap-2"><input type="radio" name="gender" value="Other" checked={gender==='Other'} onChange={(e)=>setGender(e.target.value)} /> Other</label>
        </div>
        {errors.gender && <p className="text-red-500 text-sm">{errors.gender}</p>}

        <div className="flex gap-3">
          <button type="submit" className="flex-1 p-3 bg-primary text-light rounded-lg">Submit</button>
          <button type="button" onClick={() => navigate('/option')} className="flex-1 p-3 bg-light border border-primary text-primary rounded-lg">Cancel</button>
        </div>
      </form>
    </div>
  )
}

export default Registration
