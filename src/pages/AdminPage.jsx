import { Button } from '@mui/material'
import React from 'react'
import { Link } from 'react-router-dom'

const AdminPage = () => {
  return (
    <div className='d-flex justify-content-center align-items-center'>
      <div>
        <div className='border bg-light mt-5 p-5 mb-5 rounded'>
          <h1 className='text-center mt-1'>Admin Login</h1>
          <div className='mt-5'>
            <label htmlFor="email">Enter Username:</label>
            <input id='email' type="text" placeholder='E-mail' />
          </div>
          <div className='mt-4'>
            <label htmlFor="password">Enter Password:</label>
            <input type="password" placeholder='Password' id='password' />
          </div>
          <div className='text-center mt-4'><Link to={'/candidateList'}><Button>Login</Button></Link></div>
        </div>
      </div>
    </div>
  )
}

export default AdminPage