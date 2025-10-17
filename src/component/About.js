import React from 'react';

function About(props) {
    return (
        <>
  {/* Page Header Start */}
  <div
    className="container-fluid page-header py-5 wow fadeIn"
    data-wow-delay="0.1s"
  >
    <div className="container text-center py-5">
      <h1 className="display-2 text-white mb-4">About Us</h1>
      <nav aria-label="breadcrumb">
        <ol className="breadcrumb justify-content-center mb-0">
          <li className="breadcrumb-item">
            <a href="#">Home</a>
          </li>
          <li className="breadcrumb-item">
            <a href="#">Pages</a>
          </li>
          <li className="breadcrumb-item text-white" aria-current="page">
            About Us
          </li>
        </ol>
      </nav>
    </div>
  </div>
  {/* Page Header End */}

  {/* About Start */}
  <div className="container-fluid py-5 about bg-light">
    <div className="container py-5">
      <div className="row g-5 align-items-center">
        <div className="col-lg-5 wow fadeIn" data-wow-delay="0.1s">
          <div className="video border">
            <button data-bs-toggle="modal">
              <span />
            </button>
          </div>
        </div>
        <div className="col-lg-7 wow fadeIn" data-wow-delay="0.3s">
          <h4 className="text-blue mb-4 border-bottom border-info border-2 d-inline-block p-2 title-border-radius">
            About Us
          </h4>
          <h1 className="text-dark mb-4 display-5">
            The Future of Global Leaders!
          </h1>
          <p className="text-dark mb-4">
            BELTEI International University was established in 2012 under the
            development of BELTEI International Institute, which was originally
            established in 2002. BELTEI International University is a private
            university which locates in Boeung Kengkang 3. Vision BELTEI
            International University will become the most well-known university
            in Cambodia with high quality of education in alignment with
            national program and international program standards, which is
            recognized worldwide and in accordance with the BELTEI's slogan:
            BELTEI International University The Future of Global Leaders.
          </p>
          <div className="row mb-4">
            <div className="col-lg-6">
              <h6 className="mb-3">
                <i className="fas fa-check-circle me-2" />
                English Intensive Courses
              </h6>
              <h6 className="mb-3">
                <i className="fas fa-check-circle me-2 text-secondary" />
                Chinese Intensive Courses
              </h6>
              <h6 className="mb-3">
                <i className="fas fa-check-circle me-2 text-secondary" />
                Computer Course
              </h6>
            </div>
            <div className="col-lg-6">
              <h6 className="mb-3">
                <i className="fas fa-check-circle me-2" />
                Highly Secured
              </h6>
              <h6 className="mb-3">
                <i className="fas fa-check-circle me-2 text-secondary" />
                Friendly Environment
              </h6>
              <h6>
                <i className="fas fa-check-circle me-2 text-secondary" />
                Qualified Teacher
              </h6>
            </div>
          </div>
          <a href="" className="btn btn-secondary px-5 py-3 btn-border-radius">
            More Details
          </a>
        </div>
      </div>
    </div>
  </div>


</>

    );
}

export default About;