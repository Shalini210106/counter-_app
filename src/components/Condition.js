import React, { useState } from 'react'

function Condition() {
    const[num, setNum]=useState(0);
  return (
    <div >
        
       <div style={{alignItems:'flex-start'}}>
        <button style={{borderRadius:'150px'}}onClick={()=>setNum(num+1)}>+</button>
        <input type='number'value={num}></input>
        <button style={{borderRadius:'150px'}}onClick={()=>{if(num>0){setNum(num-1)}}}>-</button>
       
        </div>
        </div>
  )
}

export default Condition
