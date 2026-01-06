import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { updateUser } from '../slices/userSlice';

export default function Update() {
  const {id} =useParams();
    const userList = useSelector((state)=>state.users);
    
    //console.log(id);
    //console.log(userList);
    
    
    const currenItem = userList.filter(item=>item.id==id);
    //console.log(currenItem[0]);
    

    const {email,name} =currenItem[0];
    //console.log(email);
    
    const [uemail,setEmail] = useState(email);
    const [uname,setName]=useState(name);
    const navigate = useNavigate();
    const dispatch = useDispatch();

     const handleUpdateSubmit =(e)=>{
        e.preventDefault();
        dispatch(updateUser({
          id:id,
          name:uname,
          email:uemail
        }))
        navigate('/');
      }
  return (
    <div>
      <h1>Update User</h1>
      <form onSubmit={handleUpdateSubmit}>
        <div className="form-group">
          <label>Email</label>
          <input type="email" value={uemail}  placeholder='Enter the Email' className='form-control' onChange={(e)=>setEmail(e.target.value)} />
        </div>
        <div className="form-group mb-5">
          <label>Name</label>
          <input type="text" value={uname}  placeholder='Enter the Name' className='form-control' onChange={(e)=>setName(e.target.value)} />
        </div>
        <button className='btn btn-success'>Update</button>
      </form>
    </div>
  )
}
