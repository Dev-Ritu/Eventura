import React from 'react'

 const UserDetails
 = async({params}: {params: Promise<{id:String}>}) => {
    const {id}  = await params;
  return (
    <div>{`UserDetails ${id} is here`}

    </div>
  )
}

export default UserDetails;