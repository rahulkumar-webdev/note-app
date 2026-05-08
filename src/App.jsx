 import React, { useEffect, useState } from 'react'
 
 const App = () => {
 const [input, setInput] = useState("");
 const [textinp, setTextinp] = useState("");
const [store, setStore] = useState(JSON.parse(localStorage.getItem("value")) || []);
 
function create(){
  setInput("")
  setTextinp("")
const val = [...store]
val.push({textinp,input})
setStore(val)
localStorage.setItem("value",JSON.stringify(val))
}
const dltbtn = (idx)=>{
const val =  [...store];
val.splice(idx,1);
  setStore(val);
localStorage.setItem("value",JSON.stringify(val))

}

   return (
     <div className='lg:flex   bg-[#5DF8D8]  '>
       <div className='  w-full border-r-2 pr-20 flex  justify-center items-center sm:py-10'>
        <div className='w-150 '>
        <input type="text" value={input} onChange={(e)=>setInput(e.target.value)} className='pl-3 h-10 mb-3 border-2 rounded-xl border-amber-400 w-full' placeholder='Enter yourheading' />
        <textarea value={textinp} onChange={(e)=>setTextinp(e.target.value)}  className='pl-3 py-2 w-full h-30 border-amber-200 border-2 rounded-xl' name="text" id=""> </textarea>
        <button className='w-full bg-green-400 active:scale-98 rounded my-2 h-10' onClick={create} >create</button>
        </div>
       </div>
       {/* otherhalf */}
       <div className='w-full bg-[#5DF8D8] pl-10 '>
        <h1 className='text-4xl mb-3'>your text</h1>
        <div className=' flex gap-3 flex-wrap '>
       
        {store.map((idx,key)=>{



          return <div key={key} className='relative h-40 w-30 rounded-xl mx-2 p-2 bg-[#3B7597] text-amber-100  '>
                    <h1 className='text-2xl  font-bold'>{idx.input}</h1>
                    <p>{idx.textinp}</p>

                    <button className='h-5 w-25 bg-[#093C5D] rounded active:scale-95 absolute bottom-2 ' onClick={
                      (e)=>{
                        dltbtn(key)
                         
                      }
                    }>delete!</button>
                 </div>
        })} 
        
        </div>
       </div>
     </div>
   )
 }
 
 export default App
 