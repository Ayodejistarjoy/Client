
// import { Route, Router, Routes } from 'react-router-dom'
import './App.css'
import Amazon from './Component/Amazon'
import Apple from './Component/Apple'
import Footer from './Component/Footer'
import Homepage from './Component/Homepage'
import Navbar from './Component/Navbar'
import Ebay from './Component/Ebay'
import Google from './Component/Google'
import Razer from './Component/Razer'
import Sephora from './Component/Sephora'
import Visa from './Component/Visa'
import Notfond from './Component/Notfond'

import { BrowserRouter as Router, Route, Routes, } from 'react-router-dom'




function App() {


  return (
    <>
      <Navbar />
      <Router>

        <Routes>
          <Route path='/' element={<Homepage />} />
          <Route path='/amazon' element={< Amazon />} />
          <Route path='/apple' element={< Apple />} />
          <Route path='/ebay' element={< Ebay />} />
          <Route path='/google' element={< Google />} />
          <Route path='/razer' element={< Razer />} />
          <Route path='/sephora' element={< Sephora />} />
          <Route path='/visa' element={<Visa />} />
          <Route path='/*' element={<Notfond />} />




        </Routes>

      </Router>
      <Footer />


    </>
  )
}

export default App
