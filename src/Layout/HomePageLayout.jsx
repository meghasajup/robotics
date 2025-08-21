import React from 'react'
import { Outlet } from 'react-router-dom'
import Header from '../Components/Header'
import Footer from '../Components/Footer'

export const HomePageLayout = () => {
  return (
    <div >
      <Header />
      <div className='min-h-screen '><Outlet /></div>
      <Footer />
    </div>
  )
}
