import React from 'react'
import { Route, Routes } from 'react-router'
import Home from './components/Home'
import SignIn from './components/SignIn'
import SignUp from './components/SignUp'
import Account from './components/Account'
import { ContextProvider } from './context/UserContext'

const App = () => {
  return (
    <div>
     <ContextProvider> 
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='signin' element={<SignIn/>}/>
        <Route path='signup' element={<SignUp/>}/>
        <Route path='account' element={<Account/>}/>
      </Routes>
     </ContextProvider> 
    </div>
  )
}

export default App
