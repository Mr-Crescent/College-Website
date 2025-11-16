import React from 'react'
import './App.css'
import Header from './Components/Header'
import Home from './Components/Home'
import NextToHome from './Components/NextToHome'
import Programs from './Components/Programs'
import Essential from './Components/Essential'
import BeforeFooter from './Components/BeforeFooter'
import Footer from './Components/Footer'

function App() {

  
/* @media (min-width: 768px) and (max-width: 1024px) 

   @media (min-width: 1025px)
   
*/ 
  
  return (
    <>
      <Header />
      <Home />
      <NextToHome />
      <Programs />
      <Essential />
      <BeforeFooter />
      <Footer />
    </>
  )
}

export default App
