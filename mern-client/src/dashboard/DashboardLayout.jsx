import React from 'react'
import { Outlet } from 'react-router-dom'
import SideBar  from './SideBar.jsx'
const DashboardLayout = () => {
  return (
    <div className='flex gap-4 flex-row md:flex-col'>
      <SideBar></SideBar>
      <Outlet>
      </Outlet>
    </div>
  )
}

export default DashboardLayout
