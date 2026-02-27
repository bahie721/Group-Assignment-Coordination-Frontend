import { Routes, Route } from 'react-router-dom'
import LandingPage from './001LandingPage/001LandingPage.jsx'
import LoginPage from './002LoginPage/002LoginPage.jsx'

function App() {

  return (
    <>
      <Routes>
        <Route path="/" element={<LandingPage/>} />
        <Route path="/login" element={<LoginPage/>} />
      </Routes>
    </>
  );

}

export default App
