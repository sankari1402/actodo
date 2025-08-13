function TodoIteam (props){
    const activityArr = props.activityArr
    const setActivityArr = props.setActivityArr
    function handleDelete(deleteId){
      var temArr = activityArr.filter(function(iteam){
        if (iteam.id === deleteId)
        {
            return false
        }
        else{
            return true
        }
      

      })
       setActivityArr(temArr)
    }
    return(
        <div className="flex justify-between">
        <p>{props.index+1}.{props.iteam.activity}</p>
        <button className="text-red-700" onClick={()=>handleDelete(props.id)}>Delete</button>
        </div>
    )
}
export default TodoIteam