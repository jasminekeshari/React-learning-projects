import { useState } from "react";
import Todo from "./components/todo";
import Timer from "./components/timer"


function App(){

  return(
    <div>
      <div>
         <Todo /> 
      </div>
      <div>
         <Timer />
      </div>
    </div>
    
  );

}

export default App;