import React, { useState } from 'react'

const App = () => {

const [tittle, setTittle] = useState("");
const [details,setDetails] = useState("")
const [task, settask] = useState([]);



const formHandler = (e)=>{
  e.preventDefault();

  const copyTask = [...task];
  copyTask.push({tittle,details});
  settask(copyTask);

  setTittle("");
  setDetails("");
}

const deleteNote = (idx)=>{
  const copyTask = [...task];
  copyTask.splice(idx,1)
  settask(copyTask);
}

  return (
    <div className='bg-zinc-900 h-screen w-full text-white lg:flex '>
      <form onSubmit={(e)=>{
        formHandler(e);
      }} className='flex gap-4 items-start flex-col p-10 lg:w-1/2'>
        <h1 className='text-4xl font-bold'>Add Notes</h1>
         {/* first input for heading*/}

          <input type="text" placeholder='Enter Notes Heading' className=' w-full font-medium px-5 py-2 border-2 rounded outline-none' value={tittle} onChange={(e)=>{
            setTittle(e.target.value);
          }}/>

          {/* second input for heading*/}
        <textarea type="text" className='w-full font-medium px-5 py-2 border-2 rounded h-32 outline-none text-xl' placeholder='Enter details'value={details} onChange={(e)=>{
          setDetails(e.target.value);
        }} />

        {/* button to submit */}
        <button className='w-full bg-white text-black px-5 py-2 rounded font-semibold outline-none active:scale-90'>Add Notes</button>
      </form>

      {/* note div */}
      <div className=' p-10 lg:w-1/2 lg:border-l overflow-hidden'>
      <h1 className='text-4xl font-bold ml-2'>Recent Notes</h1>
      <div className='flex flex-wrap gap-5 mt-4 overflow-y-auto px-8 py-4 h-[90%] items-start justify-start'>
        {task.map((elem,idx)=>{
          return <div key={idx} className='relative flex flex-col items-start justify-between h-52 w-40 rounded-2xl bg-[url("https://imgs.search.brave.com/8Wit9w-9jlxV_FRsbLhIcpXpM6V_fnPjm1rr9LZRzQ8/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9zdGF0/aWMudmVjdGVlenku/Y29tL3N5c3RlbS9y/ZXNvdXJjZXMvdGh1/bWJuYWlscy8wMDkv/MzEzLzYyOS9zbWFs/bC90b3JuLXBhcGVy/LWNsaXAtYXJ0LWZy/ZWUtcG5nLnBuZw")] text-black bg-cover pt-3 pb-4 px-4 '>
            <h4 className='font-bold text-xl leading-tight mt-1 '>{elem.tittle}</h4>
            <p className="text-md font-semibold leading-tight text-gray-700 mt-3 ">{elem.details}</p>
            <button onClick={()=>{
              deleteNote(idx);
            }} className='w-full bg-red-400 text-white cursor-pointer  text-xs py-1 rounded mt-auto active:scale-95 font-bold'>Delete</button>
            </div>
        })}
      </div>
        
      </div>
    </div>
  )
}

export default App