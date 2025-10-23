import React from "react";

export default function About() {
  return (
    <>
      <div
        className="d-flex flex-wrap justify-content-center align-items-end"
        style={{ backgroundColor: "#1abc9c" , minHeight:"80vh"}}
      >
        <div className="text-center text-white ">
          <h2 className="text-uppercase h1 fw-bolder pt-5">about component</h2>
          <div className="star py-1 position-relative">
            <i className="fa-solid fa-star "></i>
          </div>
        </div>
        <div className="container w-75 pb-5 text-white align-self-start">
          <div className="row align-items-start ">
            <div className="col-6 p-1">
              <p>
                Freelancer is a free bootstrap theme created by Route. The
                download includes the complete source files including HTML, CSS,
                and JavaScript as well as optional SASS stylesheets for easy
                customization.
              </p>
            </div>
            <div className="col-6 p-1">
              <p>
                Freelancer is a free bootstrap theme created by Route. The
                download includes the complete source files including HTML, CSS,
                and JavaScript as well as optional SASS stylesheets for easy
                customization.
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
