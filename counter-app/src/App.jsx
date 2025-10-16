import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  const handleevent=(newcount) => {
    
    if(newcount<0){
      alert("count cannot be negative");
      return 0;
    }
    else if(newcount==10){
     alert("🥳✨...high count...🥳✨");
     setCount(newcount);

    }
      else{
       setCount(newcount);
    }
 }

  return (
    <>
      
    
      <h1>Counter App</h1>
      <div className="card">
        <button className='head' onClick={() => setCount((count) => count )}>
          count : {count}
        </button>
        </div>
          <button className='incre' onClick={() => handleevent(count+1) }>
          increment
        </button>
        <button className='decre' onClick={() => handleevent(count-1)}>
         decrement
        </button>
         <button className='zero' onClick={() => setCount((count) => count*0)}>
        zero
        </button>

        
        
    </>
  )
}

export default App
