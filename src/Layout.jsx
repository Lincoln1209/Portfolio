import React from 'react'
import { Outlet } from 'react-router'
import NavBar from './Component/NavBar'
import Footer from './Component/Footer'

const Layout = () => {
  return (
    <>
        <NavBar/>
        <Outlet />
        <Footer/>
    </>
  )
}

export default Layout