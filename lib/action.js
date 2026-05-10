'use server'

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";


export const createUser = async (formData) => {
  const newData = Object.fromEntries(formData.entries());
  console.log(newData , "NEW");
  const res = await fetch('http://localhost:8000/users', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(newData)
  });

  const data = await res.json();

  console.log("After data", data);

  revalidatePath('/Users');

  return data;
};
export const updateUser = async(userid, formData) =>{
  'use server'
   const updateData = Object.fromEntries(formData.entries());
   const res = await fetch(`http://localhost:8000/users/${userid}`,{
    method:'PATCH',
    headers:{
      'content-type':'application/json'
    },
    body: JSON.stringify(updateData)
   })
     const data = await res.json();
     if(data.modifiedCount > 0){
      revalidatePath('/Users')
      redirect('/Users')
     }
     return data
} 
export const deleteUser = async (userid) => {

  const res = await fetch(`http://localhost:8000/users/${userid}`, {
    method: 'DELETE',
  });

  const data = await res.json();

  console.log('After delete', data);

  if (data.deletedCount > 0) {
    revalidatePath('/Users');
  }

  return data;
};