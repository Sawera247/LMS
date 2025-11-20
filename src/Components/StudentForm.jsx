import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const StudentForm = () => {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [fatherName, setFatherName] = useState("");
  const [studentClass, setStudentClass] = useState("");
  const [group, setGroup] = useState("");
  const [roll, setRoll] = useState("");
  const [rollError, setRollError] = useState("");
  const [month, setMonth] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const classes = Array.from({ length: 10 }, (_, i) => i + 1);
  const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

  const calculateFees = (classNum) => {
    const classInt = parseInt(classNum);
    if (classInt >= 8) return 5000;
    if (classInt >= 6) return 4000;
    if (classInt >= 3) return 3000;
    return 2000;
  };

  const monthlyFee = calculateFees(studentClass);
  const yearlyFee = monthlyFee * 12;

  const handleRoll = (e) => {
    const value = e.target.value;
    setRoll(value);

    if (value.length < 3 || value.length > 9) {
      setRollError("Roll number must be between 3 and 9 digits.");
    } else {
      setRollError("");
    }
  };

  const handleSubmit = () => {
    if (!name || !fatherName || !studentClass || !roll || !month) return;

    if (rollError) return;

    setSubmitted(true);
  };

  return (
    <>
      {!submitted ? (
        <div className="p-6 max-w-md mx-auto space-y-4 syriac">

          <input required
            type="text"
            placeholder="Student Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full p-3 border border-gray-300 rounded focus:outline-none"
          />

          <input required
            type="text"
            placeholder="Father Name"
            value={fatherName}
            onChange={(e) => setFatherName(e.target.value)}
            className="w-full p-3 border border-gray-300 rounded focus:outline-none"
          />

          <select
            className="w-full p-3 border border-gray-300 rounded focus:outline-none text-grayish"
            value={studentClass}
            onChange={(e) => setStudentClass(e.target.value)}
          >
            <option value="">Select Class</option>
            {classes.map((cls) => (
              <option key={cls} value={cls}>
                {cls}
              </option>
            ))}
          </select>

          {(studentClass === "9" || studentClass === "10") && (
            <select
              className="w-full p-3 border border-gray-300 rounded focus:outline-none text-grayish"
              value={group}
              onChange={(e) => setGroup(e.target.value)}
            >
              <option value="">Select Group</option>
              <option value="Science">Science</option>
              <option value="General">General</option>
            </select>
          )}

          <select
            className="w-full p-3 border border-gray-300 rounded focus:outline-none text-grayish"
            value={month}
            onChange={(e) => setMonth(e.target.value)}
          >
            <option value="">Select Month</option>
            {months.map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
          </select>

          <input required
            type="number"
            placeholder="Roll Number"
            value={roll}
            onChange={handleRoll}
            className="w-full p-3 border border-gray-300 rounded focus:outline-none"
          />

          {rollError && <p className="text-red-500 text-sm">{rollError}</p>}

          <button
            onClick={handleSubmit}
            className="w-full p-3 bg-primary text-light rounded-xl hover:bg-deep"
          >
            Submit
          </button>
        </div>
      ) : (
        <div className="p-8 mx-auto w-[60vw] bg-soft shadow-lg rounded-2xl syriac mt-10">
            <h2 className="text-3xl font-bold text-primary mb-8 text-center tracking-wide">
                Fees Voucher
            </h2>

            <div className="space-y-4 mb-8">
                <div className="flex justify-between py-2 border-b border-grayish/40">
                <span className="font-semibold text-grayish">Student Name:</span>
                <span className="text-primary font-medium">{name} {fatherName}</span>
                </div>

                <div className="flex justify-between py-2 border-b border-grayish/40">
                <span className="font-semibold text-grayish">Class:</span>
                <span className="text-primary font-medium">{studentClass}th</span>
                </div>

                <div className="flex justify-between py-2 border-b border-grayish/40">
                <span className="font-semibold text-grayish">Month:</span>
                <span className="text-primary font-medium">{month}</span>
                </div>

                <div className="flex justify-between py-2 border-b border-grayish/40">
                <span className="font-semibold text-grayish">Monthly Fee:</span>
                <span className="text-primary font-bold">{monthlyFee}</span>
                </div>

                <div className="flex justify-between items-center p-3 rounded-xl bg-soft border border-primary">
                <span className="font-bold text-primary text-lg">Yearly Total:</span>
                <span className="text-primary font-extrabold text-xl">{yearlyFee}</span>
                </div>
            </div>

            <button
                onClick={() => navigate('/option')}
                className="w-full p-3 bg-primary text-light rounded-xl hover:bg-deep hover:shadow-md transition-all"
            >
                Back to Home
            </button>
            </div>
      )}
    </>
  );
};

export default StudentForm;
