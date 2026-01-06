import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { addUsers } from '../slices/userSlice';
import { useNavigate } from 'react-router-dom';

export default function Insert() {
  const [email,setEmail] = useState('');
  const [name,setName]=useState('');
  const dispatch = useDispatch();
  const userList = useSelector((state)=>state.users);
  const navigate = useNavigate();

  const handleSubmit =(e)=>{
    e.preventDefault();
    dispatch(addUsers({id:userList[userList.length-1].id+1,email,name}));
    navigate('/');
  }

  return (
    <div>
      <h1>Add new User</h1>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Email</label>
          <input type="email" value={email} placeholder='Enter the Email' className='form-control' onChange={(e)=>setEmail(e.target.value)}/>
        </div>
        <div className="form-group mb-5">
          <label>Name</label>
          <input type="text" value={name} placeholder='Enter the Name' className='form-control' onChange={(e)=>setName(e.target.value)}/>
        </div>
        <button className='btn btn-success'>Submit</button>
      </form>
      
    </div>
  )
}
