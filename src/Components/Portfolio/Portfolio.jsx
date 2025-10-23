import React, { useState } from "react";
import port1 from '../../assets/poert1.png'
import port2 from '../../assets/port2.png'
import port3 from '../../assets/port3.png'

export default function Portfolio() {
  const [clicked, setClicked] = useState(false);
  return (
    <>
      <div className="d-flex flex-wrap justify-content-center align-items-end">
        <div className="text-center " style={{color:'#2c3e50'}}>
          <h2 className="text-uppercase h1 fw-bolder pt-5">Portfolio component</h2>
          <div className="star2 py-1 position-relative">
            <i className="fa-solid fa-star "></i>
          </div>
        </div>
        <div className="container">
          <div className="row">
            <div className="col-lg-4">
              <div className="inner px-2 py-4">
                <div className="img-wrapper">
                  <img src={port1} alt="portfolio 1" className="w-100 rounded-3" />
                </div>
              </div>
            </div>
            <div className="col-lg-4">
              <div className="inner px-2 py-4">
                <div className="img-wrapper">
                  <img src={port2} alt="portfolio 1" className="w-100 rounded-3" />
                </div>
              </div>
            </div>
            <div className="col-lg-4">
              <div className="inner px-2 py-4">
                <div className="img-wrapper">
                  <img src={port3} alt="portfolio 1" className="w-100 rounded-3" />
                </div>
              </div>
            </div>
            <div className="col-lg-4">
              <div className="inner px-2 py-4">
                <div className="img-wrapper">
                  <img src={port1} alt="portfolio 1" className="w-100 rounded-3" />
                </div>
              </div>
            </div>
            <div className="col-lg-4">
              <div className="inner px-2 py-4">
                <div className="img-wrapper">
                  <img src={port2} alt="portfolio 1" className="w-100 rounded-3" />
                </div>
              </div>
            </div>
            <div className="col-lg-4">
              <div className="inner px-2 py-4">
                <div className="img-wrapper">
                  <img src={port3} alt="portfolio 1" className="w-100 rounded-3" />
                </div>
              </div>
            </div>
          </div>










        </div>
      </div>
    </>
  );
}
