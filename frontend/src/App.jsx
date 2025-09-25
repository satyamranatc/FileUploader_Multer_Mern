import React from 'react'
import axios from 'axios'

export default function App() {

  async function handleSubmit(e)
  {
    e.preventDefault();

    let data = new FormData(e.target);


    let Res = await axios.post("http://localhost:5000/api/uploadData",data,{
      headers: {
        "Content-Type": "multipart/form-data",
      }
    });


  }

  return (
    <div className='w-screen h-screen flex items-center justify-center flex-col' >

      <div className='w-[90%] h-[90%] flex items-center justify-center shadow shadow-2xl shadow-black rounded-2xl overflow-hidden' id="Formdiv">

        <form onSubmit={handleSubmit} >
          <div>
            <input className=' mt-4 px-4 py-2 bg-indigo-100 rounded-2xl '  name = "avatar" type="file" />
          </div>
          <div>
            <input className=' mt-4 px-4 py-2 border w-full h-11' name = "caption" type="text" placeholder='Photo Caption...' />
          </div>
          <div>
            <button className='bg-black text-white p-2 mt-5 active:bg-slate-700 cursor-pointer'  type="submit">Upload</button>
          </div>
        </form>

      </div>

    </div>
  )
}
