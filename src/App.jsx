import React from 'react'
import Navbar from './component/Navbar'
import { Routes, Route } from 'react-router-dom'
import Gautam from './component/Gautam'
import Raj from './component/Raj'
import Asu from './component/Asu'

function App() {
  return (
    <>
      <Navbar />
    <Routes>
      <Route path='' element={<Gautam />} />
      <Route path='/Raj' element={<Raj />} />
      <Route path='/Asu' element={<Asu />} />


    </Routes>
    </>
  )
}

export default App
