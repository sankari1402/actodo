import { Link, useNavigate } from "react-router-dom"
import { useState } from "react"

function Signup(props){
     const navigate = useNavigate()
    const user = props.user
     const setuser = props.setuser


     const[eusername,setEusername] = useState()
     const[epassword,setEpassword] = useState()
     
     
     function handleUInput(event){
          setEusername(event.target.value)
    }
    function handlePInput(event){
         setEpassword(event.target.value)
    }
    function adduser(){
        setuser([...user,{username:eusername,password:epassword}])
        navigate("/")
    }


    return(
        <div className="bg-black p-10">
            <div className="bg-[#EFEFEF] p-10 border rounded-md text-start">
              <h1 className="text-3xl font-medium">Hey Hi 👋</h1>
              <p>Sigin up here :)</p>
              <div className="flex flex-col gap-2 mt-2">
                
                <input
                 type="text"
                 className="w-52 border-black p-1 bg-transparent border rounded-md"
                 placeholder="username"
                 onChange={handleUInput}  />
                <input
                 type="text"
                 className="w-52 border-black p-1 bg-transparent border rounded-md"
                 placeholder="password"
                onChange={handlePInput}  />
                <input
                 type="text"
                 className="w-52 border-black p-1 bg-transparent border rounded-md"
                 placeholder="conform password"
                />
                <button className="bg-violet-500 w-24 p-1 rounded-md" onClick={adduser}>Signin</button>
                <p>Already Have an account?<Link to={"/"}  className="underline">Login</Link></p>

              </div>
            </div>

        </div>
    )
}
export default Signup