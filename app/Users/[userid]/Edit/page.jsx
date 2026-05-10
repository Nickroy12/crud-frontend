import { getDataById } from '@/lib/data'
import React from 'react'
import {Button, Input, Label, Modal, Surface, TextField} from "@heroui/react";
import { updateUser } from '@/lib/action';

const Edit = async({params}) => {
    const {userid} = await params
    const user =await getDataById(userid)
    const updateUserWrapper = async(FormData) =>{
      'use server'
       return updateUser(userid , FormData)
    }
  return (
    <div>
         Edit : {user.name}
           
     
              <div className="w-1/2 mx-auto">
                <form action={updateUserWrapper} className="flex flex-col gap-4">
                  <TextField className="w-full" name="name" type="text" defaultValue={user.name}>
                    <Label>Name</Label>
                    <Input placeholder="Enter your name" />
                  </TextField>
                  <TextField className="w-full" name="email" type="email" defaultValue={user.email}>
                    <Label>Email</Label>
                    <Input placeholder="Enter your email" />
                  </TextField>
                  <TextField className="w-full" name="role" type="text" defaultValue={user.role}>
                    <Label>Role</Label>
                    <Input placeholder="Enter your phone number" />
                  </TextField>
          <Modal.Footer>
              <Button slot="close" variant="secondary">
                Cancel
              </Button>
              <Button type='submit' slot="close">Send Message</Button>
            </Modal.Footer>
                </form>
            
              </div>
  
     

    </div>
  )
}

export default Edit