import { getDataById } from '@/lib/data'
import React from 'react'

const UserDetails = async({params}) => {
    const {userid} =await params
    const user = await getDataById(userid)
    console.log(user);
  return (
    <div>UserDetails : {user.name}</div>
  )
}

export default UserDetails