import { useState } from 'react'
import { BrowserRouter, Routes, Route } from "react-router";
import './App.css'
import Home from './Components/Home/Home/Home';
import Appointment from './Components/Appointment/Appointment/Appointment';
import Login from './Components/Login/Login/Login';
import { createContext } from 'react';
import PrivateRoute from './Components/Login/PrivateRoute/PrivateRoute';
import Dashboard from './Components/Dashboard/Dashboard/Dashboard';
import AddDoctor from './Components/AddDoctor/AddDoctor/AddDoctor';
import AllPatients from './Components/AllPatients/AllPatients';

export const UserContext = createContext();

function App() {
  const [userInfo, setUserInfo] = useState({isLoggedIn:false});
  // console.log(userInfo);

  return (
    <UserContext.Provider value={[userInfo, setUserInfo]}>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Home/>} />
          <Route element={<PrivateRoute/>}>
            <Route path='/appointment' element={<Appointment/>} />
          </Route>
          <Route element={<PrivateRoute/>}>
            <Route path='/dashboard/appointment' element={<Dashboard/>} />
          </Route>
          <Route element={<PrivateRoute/>}>
            <Route path='/allPatients' element={<AllPatients/>} />
          </Route>
          <Route element={<PrivateRoute/>}>
            <Route path='/addDoctor' element={<AddDoctor/>} />
          </Route>
          <Route path='/login' element={<Login/>} />
        </Routes>
      </BrowserRouter>
    </UserContext.Provider>
  )
}

export default App


