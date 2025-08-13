
import TodoIteam from "./TodoIteam"
function TodoList(props){

const activityArr = props.activityArr
const setActivityArr = props.setActivityArr

    return(
          <div className="bg-[#BDB4EA] border rounded-md p-2 flex-grow">
                <h1 className="text-2xl font-bold">Today's Activity</h1>
                {activityArr.length===0?<p>you haven't added anyting yet</p>:""}
                {
                    activityArr.map(function(iteam,index){
                        return <TodoIteam id={iteam.id} iteam={iteam} index={index} activityArr={activityArr} setActivityArr={setActivityArr}/>
                    })
                }
            </div>
    )
}
export default TodoList