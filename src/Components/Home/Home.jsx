import React from 'react'
import avatar from '../../assets/avataaars.svg'



export default function Home() {
  return (
    <>
    
    <div className='d-flex flex-wrap justify-content-center align-items-center py-5' style={{backgroundColor:"#1abc9c"}}>
      <div className='text-center text-white '>
        <img src={avatar} alt="avatar" className='' style={{width:'250px'}} />
        <div>
          <h2 className='text-uppercase h1 fw-bolder pt-5'>start Framework</h2>
        </div>
        <div className='star py-1 position-relative'>
          <i className='fa-solid fa-star '></i>
        </div>
        <div className='py-2'>
          Graphic Artist - Web Designer - Illustrator
        </div>
      </div>
    </div>




    </>
  )
}
