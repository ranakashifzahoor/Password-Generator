import { useState , useCallback ,useEffect ,useRef } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [length, setlength] = useState(8)
  const [numberAllowed, setnumberallowed] = useState(false)
  const [characterAllowed, setcharacterallowed] = useState(false)
  const [password, setpassword] = useState("")

   const passwordRef =useRef(null)
   

  const passwordGenerator = useCallback(()=>{
    let pass ="";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    
    if(numberAllowed)
      str +="0123456789";
    if(characterAllowed) str +="!@#$%^&*()_+";

    for(let i = 1; i <= length; i++){
      let char = Math.floor(Math.random()*str.length + 1);
      pass +=str.charAt(char);
    }
    setpassword(pass);

  } , [length, numberAllowed, characterAllowed ,setpassword]) 

   const copyToClipboard = useCallback(() => {
     passwordRef.current?.select();
    window.navigator.clipboard.writeText(password);
   
  }, [password]);

  useEffect(()=>{
    passwordGenerator();
  } ,[length, numberAllowed, characterAllowed ,passwordGenerator])  

  return (
    <>
       <h1 className="text-4xl text-white font-bold text-center my-4">Password Generator</h1>
     <div className="w-full max-w-md mx-auto shadow-md rounded-lg px-6 py-4 my-8 bg-gray-300 text-orange-500">
      <div className="flex shadow rounded-lg overflow-hidden mb-4">
        <input type='text' 
         className="outline-none w-full py-1 px-3 placeholder:text-2xl" 
         value={password}
        placeholder="Password" readOnly
        ref={passwordRef}
        />
        <button 
        
        className="bg-blue-500 text-white px-3 py-1 cursor-pointer" onClick={copyToClipboard}>Copy</button>

    </div>
     <div className='flex text-sm gap-x-4'> 
      <div className='flex items-center gap-x-2'> 
           <input type="range" 
           min="8"
           max="15"
           value={length}
           className='cursor-pointer'   
           onChange= {(e)=> setlength(e.target.value)}  
           >  
           </input>
           <label className='text-red-600 '>Length: {length}</label>

            <input type="checkbox" 
           value={characterAllowed}
           className='cursor-pointer'
           onChange={(e)=> setcharacterallowed(prev => !prev)}
           >  
           </input>
           <label className='text-red-600'>Characters: {characterAllowed}</label>
           
            <input type="checkbox" 
           value={numberAllowed}
           className='cursor-pointer'
           onChange={()=>setnumberallowed(prev => !prev)}
           >  
           </input>
           <label className='text-red-600 '>Numbers: {numberAllowed}</label>
           </div>
        </div>
     </div>

     
    
    </>
  )
}

export default App
