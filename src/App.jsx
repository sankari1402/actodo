
import Card from "./components/Card"
import TodoContainer from "./components/TodoContainer"
import { BrowserRouter,Route,Routes } from "react-router-dom"
import Login from "./pages/Login"
import Signup from "./pages/Signup"
import Landing from "./pages/Landing"
import { useState } from "react"
function App() {
  

    const [user,setuser] = useState([
        {
            username:"sankari",
            password:"123"
        }
    ])
  return (
    
      <div>
        <BrowserRouter>
        <Routes>
          <Route path='/' element ={<Login user={user} setuser={setuser}/>}/>
          <Route path='/signup' element ={<Signup user={user} setuser={setuser}/>}/>
          <Route path='/landing' element ={<Landing/>}/>
        </Routes>
        </BrowserRouter>
      
      </div>
        
    
  )
}
      

export default App
