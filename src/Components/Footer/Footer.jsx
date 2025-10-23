import React from "react";

export default function Footer() {
  return (
    <>
      <footer>
        <div className="container-fluid foot1 py-5">
          <div className=" row justify-content-around align-item-center text-white py-5">
            <div className="col-lg-4 text-center">
              <h3 className=" text-uppercase ">location</h3>
              <p>2215 John Daniel Drive</p>
              <p>Clark, MO 65243</p>
            </div>
            <div className="col-lg-4 text-center">
              <h3 className=" text-uppercase ">AROUND THE WEB</h3>
              <ul className="d-flex flex-wrap justify-content-center align-items-center list-unstyled gap-2">
                <li>
                  <div className="px-2 py-1 border border-white rounded-circle ">
                    <i className="fa-brands fa-facebook fs-6 "></i>
                  </div>
                </li>
                <li>
                  <div className="px-2 py-1 border border-white rounded-circle ">
                    <i className="fa-brands fa-twitter fs-6 "></i>
                  </div>
                </li>
                <li>
                  <div className="px-2 py-1 border border-white rounded-circle ">
                    <i className="fa-brands fa-linkedin-in fs-6 "></i>
                  </div>
                </li>
                <li>
                  <div className="px-2 py-1 border border-white rounded-circle ">
                    <i className="fa-solid fa-globe fs-6 "></i>
                  </div>
                </li>
              </ul>
            </div>
            <div className="col-lg-4 text-center ">
              <h3 className=" text-uppercase ">ABOUT FREELANCER</h3>
              <p>
                Freelance is a free to use, licensed Bootstrap theme created by
                Route
              </p>
            </div>
          </div>
        </div>
        <div className="foot2  text-white d-flex flex-wrap justify-content-center p-3 ">
          <div>Copyright © Your Website 2021</div>
        </div>
      </footer>
    </>
  );
}
