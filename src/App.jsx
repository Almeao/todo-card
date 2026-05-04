import React from 'react'
import Card from './components/Card'
import { useState } from 'react'
const App = () => {

  const [name, setname] = useState('')
  const [role, setrole] = useState('')
  const [description, setdescription] = useState('')
  const [profilePicture, setprofilePicture] = useState('')

  const [alluser, setalluser] = useState([])


 const handleSubmit = (e) => {
  e.preventDefault();

  let finalProfilePicture = profilePicture;

  if (profilePicture === '') {
    finalProfilePicture = 'https://cdn-icons-png.flaticon.com/512/149/149071.png';
  }

  const newUser = { 
    name, 
    role, 
    description, 
    profilePicture: finalProfilePicture 
  };

  const updatedUsers = [...alluser, newUser];
  
  setalluser(updatedUsers);

  setname('');
  setrole('');
  setdescription('');
  setprofilePicture('');

  console.log(updatedUsers);
};


const deleteHandler = (idx) => {
const oldUsers = [...alluser];
oldUsers.splice(idx, 1);
setalluser(oldUsers);

}

  return (
    <div className='min-h-screen w-screen bg-black flex flex-col items-center justify-start pt-10 gap-5' >
      <form
      onSubmit={(e)=>
      {
        handleSubmit(e)
      }
      }
      className='h-auto w-[50%] bg-white p-5 rounded-lg flex flex-wrap align-content justify-center gap-5'
      >
        <input 
        type="text"
        placeholder='profile picture url'
        value={profilePicture}
        onChange={(e) => setprofilePicture(e.target.value)}
        className='h-10 w-70 border border-gray-300 rounded-md px-3'
        />

        <input 
        type="text"
        placeholder='name'
        required
        value={name}
        onChange={(e) => setname(e.target.value)}
        className='h-10 w-70 border border-gray-300 rounded-md px-3'
        />

        <input 
        type="text"
        placeholder='role'
        value={role}
        onChange={(e) => setrole(e.target.value)}
        className='h-10 w-70 border border-gray-300 rounded-md px-3'
        />
        
        <input 
        type="text"
        placeholder='description'
        required
        value={description}
        onChange={(e) => setdescription(e.target.value)}
        className='h-10 w-70 border border-gray-300 rounded-md px-3'
        />

        <button 
        
        className='h-10 w-70 bg-blue-500 text-white rounded-md hover:bg-blue-600'>Submit</button>
      </form>


      <div className='flex gap-5 flex-wrap justify-center'>

     { alluser.map(function (elem,idx) {
       return <Card elem={elem} idx={idx} ondelete={deleteHandler} />
      })}
      </div>
        
  

    </div>
  )
}

export default App
