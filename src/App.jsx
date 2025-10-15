import React from 'react'
import {Route,Routes} from 'react-router-dom';
import User from "./components/User";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Service from "./pages/Services";
import Navbar from "./components/Navbar"
const App = () => {
  return (
    <div>
    <Navbar/>
    <Routes>
      <Route path="/" Component={Home}/>
      <Route path="/about" Component={About}/>
      <Route path="/service" Component={Service}/>
      <Route path="/contact" Component={Contact}/>

    </Routes>
      {/* <User name="Vidhu" department="CSE"
      skills={['HTML','CSS','JS','JAVA','MERN']}/> */}
    </div>
  )
}

export default App
