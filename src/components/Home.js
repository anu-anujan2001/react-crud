import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom';
import { deleteUser } from '../slices/userSlice';


export default function Home() {
  const userList = useSelector((state)=>state.users);
  const dispatch = useDispatch();
  
  const handleDelete =(did)=>{
    console.log(did);
    
    dispatch(deleteUser(did));
  }
  
  return (
    <>
      <Link to="/add" className='btn btn-danger m-4'>Add User</Link>
      <h1 className='text-center pb-5 text-primary'>Users Table</h1>
      <table className='table m-4'>
        <thead>
          <tr>
            <th>ID</th>
            <th>Email</th>
            <th>Name</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {userList.map((item,index)=>(
            <tr>
              <td>{item.id}</td>
              <td>{item.email}</td>
              <td>{item.name}</td>
              <td>
                <Link to={`/update/${item.id}`} className='btn btn-warning m-2'>Update</Link>
                <button onClick={()=>handleDelete(item.id)} className='btn btn-danger'>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  )
}
