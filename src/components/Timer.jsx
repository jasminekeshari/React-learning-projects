import { useState, useEffect } from "react";

function timer(){
    const[seconds, setSeconds]=useState(0);

    useEffect(()=>{
        console.log("timer started");

        const timer=setInterval(()=>{
            setSeconds((prev)=> prev+1);
            console.log('seconds:${seconds}');
        },1000);

        //cleanup function
        return()=>{
            clearInterval(timer)
        }
    },[]);

    return(
        <div style={{display:"flex", justifyContent:"center" }}>
            <h1 style={{color:"black", textDecorationStyle:"solid", textDecorationLine:"underline"}}>Timer:</h1>
            
            
            <h1 style={{color:"red"}}>Time:{seconds}</h1>
        </div>
    )
}

export default timer;