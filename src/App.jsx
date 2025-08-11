import { useState } from 'react';
import './App.css';

function App() {
  const [count, setCount] = useState(10);
  const [color1, setColor1] = useState('red');
  const [title,setTitle]= useState("press 10 times or you loose")
  const clickfunc= () => {
    setCount(count-1);
    setColor1(prevColor => (prevColor === 'red' ? 'yellow' : 'red'));
 if (count === 1) {
  alert("Never Give Up");
  setCount(10000);
  setTitle("press 10000 times or you loose");
 
} 



  }
  

  return (
    <div className="app" style={{backgroundColor:'brown',padding:'50px',borderRadius:'100px'}}>
      <h1 style={{backgroundColor:'red',border:'12',borderBlockColor:'white',borderBlockStyle:'solid',borderRadius:'5px',padding:'20px'}}>{title}</h1>
      <p style={{fontSize:'50px'}}> {count} <span style={{color:'yellow',fontFamily:'sans-serif'}}> More to go</span></p> 
      <button onClick={clickfunc}
       style={{fontSize:'60px',backgroundColor: color1, borderRadius:'400px',borderColor:'black',borderWidth:'10px'}}>Click</button>
    </div>
  );
}

export default App;
