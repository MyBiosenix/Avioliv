import React from 'react'
import Home from './Pages/Home'
import AboutPage from './Pages/AboutPage'
import Services from './Pages/Services'
import Packages from './Pages/Packages'
import ReviewPage from './Pages/ReviewPage'
import Proofs from './Pages/Proofs'
import Contact from './Pages/Contact'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'

function App() {
  return (
    <div>
      <Router>
        <Routes>
          <Route path='/' element={<Home/>}/>
          <Route path='/about' element={<AboutPage/>}/>
          <Route path='/services' element={<Services/>}/>
          <Route path='/packages' element={<Packages/>}/>
          <Route path='/reviews' element={<ReviewPage/>}/>
          <Route path='/proofs' element={<Proofs/>}/>
          <Route path='/contact' element={<Contact/>}/>
        </Routes>
      </Router>
    </div>
  )
}

export default App
