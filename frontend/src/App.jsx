import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Login from './pages/login';
import Projects from './pages/projects';  
import Tasks from './pages/tasks';
import Team from './pages/team';
import Calender from './pages/calender';
import Clients from './pages/clients';
import Dashboard from './pages/dashboard';
import Settings from './pages/settings';
import Register from './pages/register';
import Admin from './pages/admin/adminlayout';
import Admindashboard from './pages/admin/dashboard';
import Userdetails from './pages/admin/userdetails';
import Adminsettings from './pages/admin/settings';
import Profile from './pages/profile';

function App() {
  return(
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Login/>} />
          <Route path="/projects" element={<Projects/>}/>
          <Route path="/tasks" element={<Tasks/>}/>
          <Route path="/team" element={<Team/>}/>
          <Route path="/calender" element={<Calender/>}/>
          <Route path="/clients" element={<Clients/>}/>
          <Route path="/dashboard" element={<Dashboard/>}/>
          <Route path="/settings" element={<Settings/>}/>
          <Route path="/register" element={<Register/>}/>
          <Route path="/admin" element={<Admin/>}>
            <Route path="dashboard" element={<Admindashboard/>}/>
            <Route path="userdetails" element={<Userdetails/>}/>
            <Route path="settings" element={<Adminsettings/>}/>
          </Route>
          <Route path="/profile" element={<Profile/>}/>
        </Routes>
      </BrowserRouter>
  );
}

export default App
