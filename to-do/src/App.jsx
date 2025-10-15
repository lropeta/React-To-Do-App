import { useState } from 'react'
import './styling/App.css'
import Home from './pages/home'
import ToDo from './pages/to-do'
import Complete from './pages/complete'
import NavBar from './components/NavBar'
import {BrowserRouter, Routes,Route} from 'react-router-dom'

function App() {
  return (
    <div>
      <BrowserRouter>
        <NavBar/>
        <Routes>
          <Route path='/' element={<Home/>}></Route>
          <Route path = '/to-do' element={<ToDo/>}></Route>
          <Route path = '/complete' element = {<Complete/>}></Route>
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App
