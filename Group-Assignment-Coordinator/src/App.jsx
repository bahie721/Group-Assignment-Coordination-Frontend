import { Routes, Route } from 'react-router-dom'
import LandingPage from './001LandingPage/001LandingPage.jsx'
import LoginPage from './002LoginPage/002LoginPage.jsx'
import RegisterPage from './003RegisterPage/003RegisterPage.jsx'
import ConfirmationPage from './004ConfirmationPage/004ConfirmationPage.jsx'
import HomePage from './005HomePage/005HomePage.jsx'
import GroupPage from './006GroupPage/006GroupPage.jsx'
import CreateGroupPage from './007CreateGroupPage/007CreateGroupPage.jsx'
import AddPage from './008AddPage/008AddPage.jsx'
import JoinGroupPage from './009JoinGroupPage/009JoinGroupPage.jsx'
import CreateAssignmentPage from './010CreateAssignmentPage/010CreateAssignmentPage.jsx'
import AssignmentPage from './011AssignmentPage/011AssignmentPage.jsx'
import AddTaskPage from './012AddTaskPage/012AddTaskPage.jsx'
import CreateJoin from './013CreateJoin/013CreateJoin.jsx'
import TaskDetail from './012AddTaskPage/TaskDetail.jsx'

function App() {

  return (
    <>
      <Routes>
        <Route path="/" element={<LandingPage/>}/>
        <Route path="/login" element={<LoginPage/>}/>
        <Route path="/register" element={<RegisterPage/>}/>
        <Route path="/confirm" element={<ConfirmationPage/>}/>
        <Route path="/home" element={<HomePage/>}/>
        <Route path="/group" element={<GroupPage/>}/>
        <Route path="/createGroup" element={<CreateGroupPage/>}/>
        <Route path="/addPage" element={<AddPage/>}/>
        <Route path="/join" element={<JoinGroupPage/>}/>
        <Route path="/createAssignment" element={<CreateAssignmentPage/>}/>
        <Route path="/asiignment" element={<AssignmentPage/>}/>
        <Route path="/addTask" element={<AddTaskPage/>}/>
        <Route path="/createjoin" element={<CreateJoin/>}/>
        <Route path="/taskDetail" element={<TaskDetail/>}/>
      </Routes>
    </>
  );

}

export default App
