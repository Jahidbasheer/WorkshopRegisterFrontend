import React from 'react'
import './Landing.css'
import { Link} from 'react-router-dom'
import { Button } from '@mui/material'

const Landing = () => {
  return (
   <div id='bgimg'>
    <section className='mb-5'>
      <h1 className='text-center bg-black rounded w-75 text-white heading'>🤖 Unleash Your Inner Engineer: The Hustler Robotics Workshop</h1>
      
    </section>
      <section id='bg1'>
        <div className='row'>
          <div className="col-4"></div>
          <div className="col-4 text-center mt-5 box border rounded py-5 bg">
            <h3>"BUILD A BOT"</h3>
            <h5>Dive into robotics! Register now 🤖✨</h5>
            <Link to={'/register'}><Button sx={{backgroundColor:"rgba(18, 93, 199, 0.98)"}} className='text-white mt-5'>Register Now</Button></Link>
          </div>
          <div className="col-4"></div>
        </div>
      </section>
      <section>
    <p className='bg text-white m-5 text-center rounded caption'>Join **Hustler** for an intensive, hands-on **Robotics Workshop** designed to take you from concept to creation! Whether you're a beginner curious about the world of automation or a seasoned coder looking to apply your skills, this workshop provides the essential knowledge and practical experience. You'll dive deep into core topics like mechanical design, fundamental electronics, and precise programming, culminating in building and controlling your own functional robot. Don't just read about the future—build it with us. Secure your spot today and start your journey in the cutting-edge field of robotics</p>
      </section>
   </div>
  )
}

export default Landing