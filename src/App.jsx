import { Route,Routes } from 'react-router-dom'
import './App.css'
import Landing from './pages/Landing'
import RegisterationPage from './pages/RegisterationPage'
import AdminPage from './pages/AdminPage'
import CandidateTable from './components/CandidateTable'
import Header from './components/Header'
import Footer from './components/Footer'
function App() {

  return (
    <>
     <Header/>
      <Routes>
        <Route path='/' element={<Landing/>} />
        <Route path='/register' element={<RegisterationPage/>} />
        <Route path='/admin' element={<AdminPage/>} />
        <Route path='/candidateList' element={<CandidateTable/>} />
      </Routes>
     <Footer/>
    </>
    
  )
}

export default App
