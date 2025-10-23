import React from 'react'

export default function Contact() {
  return<>
        <div className="d-flex flex-wrap justify-content-center align-items-end">
          <div className="text-center " style={{color:'#2c3e50'}}>
            <h2 className="text-uppercase h1 fw-bolder pt-5">Contact Section</h2>
            <div className="star3 py-1 position-relative">
              <i className="fa-solid fa-star "></i>
            </div>
          </div>

        </div>

        <div className="container p-5">
          <div className=" mx-auto" style={{width:"60%"}}>
            <div className="mb-5">
              <input type="text" className="form-control border-top-0 border-start-0 border-end-0" id="userName" placeholder="userName" />
            </div>
            <div className="mb-5">
              <input type="number" className="form-control border-top-0 border-start-0 border-end-0" id="userAge" placeholder="userAge" />
            </div>
            <div className="mb-5">
              <input type="email" className="form-control border-top-0 border-start-0 border-end-0" id="userEmail" placeholder="userEmail" />
            </div>
            <div className="mb-4">
              <input type="password" className="form-control border-top-0 border-start-0 border-end-0" id="userPassword" placeholder="userPassword" />
            </div>
            <div>
              <button className='btn text-white'   style={{ backgroundColor: "#1abc9c"}}>send message</button>
            </div>
          </div>
        </div>
  
  
  
  
  
  </>
}
