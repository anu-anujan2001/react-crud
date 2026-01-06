import { createSlice } from "@reduxjs/toolkit";

const initialState = [
  {
    id:1,
    email:'anu2001@gmail.com',
    name:'Anujan'
  },
  {
    id:2,
    email:'kith@gmail.com',
    name:'Kithushan'
  },
  {
    id:3,
    email:'suji@gmail.com',
    name:'Sujishan'
  }
  

]

const userSlice = createSlice({
  name:'users',
  initialState,
  reducers:{
    addUsers(state,action){
      state.push(action.payload); 
    },

    updateUser(state,action){
      const {id,name,email} = action.payload;
      const uu = state.find(user =>user.id==id);
      if(uu){
        uu.name=name
        uu.email=email
      }
    },

    deleteUser(state,action){
      
      const du = state.find(user =>user.id==action.payload);
      console.log(du);
      if(du){
        return state.filter(user=>user.id!==action.payload)
      }
    }
  }
})

export const {addUsers,updateUser,deleteUser} =userSlice.actions;

export default userSlice.reducer;