import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Admin from '../AdminComponent/Admin/Admin'
import CustomerRouter from './CustomerRouter'

const Routers = () => {
  return (
    <div>
      <Routes>
        <Route path='/admin/restaurants/*' element={<Admin/>}></Route>
        <Route path='/*' element={<CustomerRouter/>}></Route>
      </Routes>
    </div>
  )
}

export default Routers
