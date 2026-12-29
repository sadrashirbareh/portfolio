import { Routes, Route } from 'react-router'
import HomePage from './pages/HomePage'
import AboutPage from './pages/AboutPage'
import NotFoundPage from './pages/NotFoundPage'
import ProjectPage from './pages/ProjectPage'
import ContactPage from './pages/ContactPage'
import MainLayout from './components/templates/MainLayout'
function App() {
  return(
    
    <Routes>
    <Route element={<MainLayout/>}>
      <Route path="/" element={<HomePage />} />
      <Route path='/about' element={<AboutPage/>} />
      <Route path='/projects' element={<ProjectPage/>}/>
      <Route path='contact' element={<ContactPage/>}/>  
      <Route path='*' element={<NotFoundPage/>}/> 
    </Route>
    </Routes>
    
  )
}

export default App
