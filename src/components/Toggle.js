import React, { useState } from 'react'

function Toggle() {
    const[isDark, setDark]=useState(false)
  return (
    <div style={{
        backgroundColor: isDark? '#222':'#fff',
        color:isDark?'#ffff':'#222',
        height:'100vh',
        textAlign:'center',
        paddingTop: 50
    }}>
        <h3>dark them || White theme</h3>
      <button onClick={()=>setDark(!isDark)}>toogle theme</button>
    </div>
  )
}

export default Toggle
