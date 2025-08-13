import Header from "../components/Header"
import Card from "../components/Card"
import TodoContainer from "../components/TodoContainer"
import { useLocation } from "react-router-dom"
function Landing() {
  
const data = useLocation()
  return (
    <>
      <div className="bg-black p-16">
       <div className="bg-slate-200 p-10 border rounded-md">
       <Header username={data.state.user}/>
         <div className="flex justify-between my-3 gap-7 flex-wrap">
        <Card bgcolour={"#8272DA"} tittle={"23° "} subtittle={"Trichy"}/>
        <Card bgcolour={"#FD6663"} tittle={"12 August"} subtittle={"14.19.25"} />
        <Card bgcolour={"#FCA201"} tittle={"Bulid using"} subtittle={"React"} />
       </div>
       <div>
        <TodoContainer/>
       </div>
       </div>
      </div>
    </>
  )
}

export default Landing
