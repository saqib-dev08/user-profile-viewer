import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Info from './information/info'
import Profile from './profile/profile'

const App = () => {
  return (
<>
<Routes>
  <Route path='/' element={<Info />}/>
  <Route path='/profile' element={<Profile />}/>
</Routes>
</>
  )
}

export default App