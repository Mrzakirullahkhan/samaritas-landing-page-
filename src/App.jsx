import { useState } from 'react'

import './App.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import WhatWeDo from './components/WhatWeDo'
import AdvisoryServices from './components/AdvisoryServices'
import Expertise from './components/Expertise'
import About from './components/About'
import ContrarianSecurity from './components/ContrarianSecurity'
import Contact from './components/Contact'
import Footer from './components/Footer'


import SamaritasLabs from './components/SamaritasLabs'

function App() {


  return (
    <>
   <Navbar/>
   <Hero/>
   <WhatWeDo/>
   <AdvisoryServices/>
   <Expertise/>
   <About/>
   <ContrarianSecurity/>
   <SamaritasLabs/>
   <Contact/>
   <Footer/>
   {/* <SectionHeading/> */}

   
    </>
  )
}

export default App
