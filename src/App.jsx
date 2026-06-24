import React from 'react'
import Header from "./pages/Header"
import { Route, Routes } from 'react-router-dom'
import Brand from './pages/Brand'
import Product from './pages/Product'
import Prem from './pages/Prem'
import Club from './pages/Club'
import Contact from './pages/Contact'
import Footer from './pages/Footer.jsx'

const App = () => {
  return (
    <div>
      <Header/>


      <Routes>


        <Route path='*' element={<Brand/>}/>
        <Route path='/product' element={<Product/>}/>
        <Route path='/prem' element={<Prem/>}/>
        <Route path='/club' element={<Club/>}/>
        <Route path='/contact' element={<Contact/>}/>
        


      </Routes>


<Footer/>


    </div>
  )
}

export default App