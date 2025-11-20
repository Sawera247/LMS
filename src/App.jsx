import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Signup from './Pages/Signup'
import Navbar from './Components/Navbar'
import Option from './Pages/Option'
import OptionDetail from './Pages/OptionDetail'

// Student Pages
import StudentFees from './Pages/Student/Fees'
import StudentRegistration from './Pages/Student/Registration'
import StudentSyllabus from './Pages/Student/Syllabus'
import StudentExamSchedule from './Pages/Student/ExamSchedule'

// Teacher Pages
import TeacherRegistration from './Pages/Teacher/Registration'
import TeacherSyllabus from './Pages/Teacher/Syllabus'
import TeacherExamSchedule from './Pages/Teacher/ExamSchedule'
import TeacherClassList from './Pages/Teacher/ClassList'

// Manager Pages
import ManagerStudentList from './Pages/Manager/StudentList'
import ManagerTeacherList from './Pages/Manager/TeacherList'
import ManagerSubjectList from './Pages/Manager/SubjectList'
import ManagerSyllabus from './Pages/Manager/Syllabus'
import ManagerFees from './Pages/Manager/Fees'
import ManagerExamTimetable from './Pages/Manager/ExamTimetable'

const App = () => {
  return (
    <>
    <Navbar/>
    <Routes>
      <Route path='/' element={<Signup/>}/>
      <Route path='/option' element={<Option/>}/>
      <Route path='/option/:role' element={<OptionDetail/>}/>

      {/* Student Routes */}
      <Route path='/student/fees' element={<StudentFees/>}/>
      <Route path='/student/registration' element={<StudentRegistration/>}/>
      <Route path='/student/syllabus' element={<StudentSyllabus/>}/>
      <Route path='/student/exam-schedule' element={<StudentExamSchedule/>}/>

      {/* Teacher Routes */}
      <Route path='/teacher/registration' element={<TeacherRegistration/>}/>
      <Route path='/teacher/syllabus' element={<TeacherSyllabus/>}/>
      <Route path='/teacher/exam-schedule' element={<TeacherExamSchedule/>}/>
      <Route path='/teacher/class-list' element={<TeacherClassList/>}/>

      {/* Manager Routes */}
      <Route path='/manager/student-list' element={<ManagerStudentList/>}/>
      <Route path='/manager/teacher-list' element={<ManagerTeacherList/>}/>
      <Route path='/manager/subject-list' element={<ManagerSubjectList/>}/>
      <Route path='/manager/syllabus' element={<ManagerSyllabus/>}/>
      <Route path='/manager/fees' element={<ManagerFees/>}/>
      <Route path='/manager/exam-timetable' element={<ManagerExamTimetable/>}/>
    </Routes>
    </>
  )
}

export default App