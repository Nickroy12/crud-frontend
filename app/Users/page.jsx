import Form from '@/Components/Form'
import Table from '@/Components/Table'


import { createUser, deleteUser } from '@/lib/action'
import { getUseData } from '@/lib/data'
import React from 'react'

const UserPage = async() => {
  const users = await getUseData()
  return (
    <>
  
    <div className='flex justify-between'>
  <div>Users: {users.length}</div>
<Form createUser={createUser} />
    </div>
       <Table users={users} userAction={deleteUser}/>
    </>
    
  )
}

export default UserPage