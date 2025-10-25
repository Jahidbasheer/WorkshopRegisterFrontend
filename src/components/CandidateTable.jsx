import React, { useEffect, useState } from 'react'
import { deleteRegistrationAPI, getAllRegistrationsAPI } from '../services/allAPIs'
import { Button } from '@mui/material'


const CandidateTable = () => {
    const [registrations,setRegistrations]=useState([])

    const fetchRegistrations=async()=>{
      const result=await getAllRegistrationsAPI()
      setRegistrations(result.data)
    }

    useEffect(()=>{
      fetchRegistrations()
    },[])

    const handleDelete= async(id)=>{
      await deleteRegistrationAPI(id)
      fetchRegistrations()
    }


  return (
    <div className="container-fluid min-vh-100 d-flex justify-content-center align-items-center bg-light py-5">
    <div className="container bg-white shadow rounded-4 p-4">
      <h2 className="text-center mb-4 text-primary fw-bold">
        Registered Candidates
      </h2>

      {
        registrations.length==0?(
        <p className="text-center text-muted">No candidates registered .</p>
      ):(
        <div className="table-responsive">
        <table className="table table-bordered table-striped align-middle text-center">
          <thead className="table-primary">
            <tr>
              <th>Name</th>
              <th>Phone</th>
              <th>Email</th>
              <th>Place</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
           { 
           registrations.map((candidate)=>(
            <tr key={candidate?.id}>
              <td>{candidate?.name}</td>
              <td>{candidate?.phone}</td>
              <td>{candidate?.email}</td>
              <td>{candidate?.place}</td>
              <td>
                <Button variant='contained' color='error' size='small' onClick={()=>handleDelete(candidate.id)}>Delete</Button>
              </td>
            </tr>
           ))}
          </tbody>
        </table>
      </div>)}

    </div>
  </div>
  )
}

export default CandidateTable