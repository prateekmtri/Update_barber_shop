'use client'
import React from 'react'
import Home from './Home/page'
import About from './about/page'
import Service from './services/page'
import Price from './services/page'
import Barber from './barbers/page'
import Contact from './contact/page'


const page = () => {
  return (
    <div>
    <Home/>
    <About/>
    <Service/>
    <Price/>
    <Barber/>
    <Contact/>
    </div>
  )
}

export default page