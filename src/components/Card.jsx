import React from 'react'

const card = (props) => {
  return (
           <div className='lg:w-[23vw] md:w-[30vw] sm:w-[45vw] rounded-xl py-8 px-8 flex items-center flex-col text-center bg-white text-black'>

      <img
      src={props.elem.profilePicture} alt="" 
      className=' size-22 rounded-full object-cover' 
      />
      <h1 className='mt-5'>{props.elem.name} </h1>
      <h4 className='mt-5 text-blue-500'>{props.elem.role}</h4>
      <p className='  text-center text-lg'>{props.elem.description} </p>

    <button onClick={() => props.ondelete(props.idx)} className='h-10 w-70 bg-red-500 text-white rounded-md hover:bg-red-600 mb-5'>delete</button>
    </div>
  )
}

export default card
