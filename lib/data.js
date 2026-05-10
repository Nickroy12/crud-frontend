export const getUseData = async()=>{
    const res = await fetch('http://localhost:8000/users')
    const data = await res.json()
    return data
}
export const getDataById = async(userid) =>{
  const res = await fetch(`http://localhost:8000/users/${userid}`)
      const data = await res.json()
    return data
}