function Card (props){
    return(
          <div style={{backgroundColor:props.bgcolour}}      className=" px-6 py-3 border text-center rounded-md flex-grow flex-wrap  ">
         <h1 className="text-xl font-bold">{props.tittle}</h1>
         <p>{props.subtittle}</p>
         </div>
    )
}
export default Card