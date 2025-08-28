import { useState } from "react";
function Todo(){

  const [tasks, setTasks]= useState([]);
  const [input, setInput]= useState("");

  const addTask=()=>{
    if(input.trim()==="")return;

    setTasks([...tasks ,input]);
    setInput("");
  };

  const deleteTask = (index) => {
    const newTask= tasks.filter((_,i)=>
    i !== index);
    setTasks(newTask);
  };

  return(
    <div style={{textAlign:"start", marginTop:"50px"}}>
      <h1>📝To-Do List </h1>

      <input value={input} onChange={(e)=>
        setInput(e.target.value) } placeholder="Enter tasks..."
      > 
      </input>

      <button onClick={addTask}>Add</button>

      <ul >
        {tasks.map((task,index)=>(
        <li key={index} > 
        {task}{"  "}
          <button style={{margin:"10px", cursor:"pointer"}} onClick={()=>
            deleteTask(index)
          }>❌ </button>

        </li>
        
        ))}
      </ul>
    </div>
  );

}

export default Todo;