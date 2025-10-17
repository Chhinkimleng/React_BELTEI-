import React from 'react';

function Service(props) {
    return (
        <>
  {/* Page Header Start */}
  <div
    className="container-fluid page-header py-5 wow fadeIn"
    data-wow-delay="0.1s"
  >
    <div className="container text-center py-5">
      <h1 className="display-2 text-white mb-4">Services</h1>
      <nav aria-label="breadcrumb">
        <ol className="breadcrumb justify-content-center mb-0">
          <li className="breadcrumb-item">
            <a href="#">Home</a>
          </li>
          <li className="breadcrumb-item">
            <a href="#">Pages</a>
          </li>
          <li className="breadcrumb-item text-white" aria-current="page">
            Services
          </li>
        </ol>
      </nav>
    </div>
  </div>
  {/* Page Header End */}
  
  {/* Service Start */}
  <div className="container-fluid service py-5">
    <div className="container py-5">
      <div
        className="mx-auto text-center wow fadeIn"
        data-wow-delay="0.1s"
        style={{ maxWidth: 700 }}
      >
        <h4 className="text-blue mb-4 border-bottom border-info border-2 d-inline-block p-2 title-border-radius">
          What We Do
        </h4>
        <h1 className="mb-4 display-3">
          Thanks To Get Started With Our School
        </h1>
      </div>
      <div className="row g-5">
        <div
          className="col-md-6 col-lg-6 col-xl-3 wow fadeIn"
          data-wow-delay="0.1s"
        >
          <div className="text-center border-info border bg-white service-item">
            <div className="service-content d-flex align-items-center justify-content-center p-4">
              <div className="service-content-inner">
                <div className="p-4">
                  <i className="fas fa-gamepad fa-6x text-info" />
                </div>
                <p className="my-3">
                  Offers students the knowledge, critical thinking skills,
                  analytical skills, communication skills, numeracy skills,
                  information technology skills and English as well as
                  professional life skills and self-esteem.
                </p>
                <a
                  href="#"
                  className="btn btn-info text-white px-4 py-2 my-2 btn-border-radius"
                >
                  Read More
                </a>
              </div>
            </div>
          </div>
        </div>
        <div
          className="col-md-6 col-lg-6 col-xl-3 wow fadeIn"
          data-wow-delay="0.3s"
        >
          <div className="text-center border-info border bg-white service-item">
            <div className="service-content d-flex align-items-center justify-content-center p-4">
              <div className="service-content-inner">
                <div className="p-4">
                  <i className="fas fa-sort-alpha-down fa-6x text-info" />
                </div>
                <p className="my-3">
                  Builds the spirit to love nation and motherland, preserve its
                  culture and national identity, obey the state laws and the
                  BELTEI's regulations as well as possess justice, morality, and
                  virtue like a bamboo shoot growing up to bamboo for the future
                  of the country.
                </p>
                <a
                  href="#"
                  className="btn btn-info text-white px-4 py-2 my-2 btn-border-radius"
                >
                  Read More
                </a>
              </div>
            </div>
          </div>
        </div>
        <div
          className="col-md-6 col-lg-6 col-xl-3 wow fadeIn"
          data-wow-delay="0.5s"
        >
          <div className="text-center border-info border bg-white service-item">
            <div className="service-content d-flex align-items-center justify-content-center p-4">
              <div className="service-content-inner">
                <div className="p-4">
                  <i className="fas fa-users fa-6x text-info" />
                </div>
                <p className="my-3">
                  Builds the spirit of students to have leadership skills, dare
                  to decide, dare to say, dare to do and dare to respond for
                  their own behaviors. Lorem, ipsum dolor sit amet consectetur
                  adipisicing elit. Repudiandae eius odit voluptates
                </p>
                <a
                  href="#"
                  className="btn btn-info text-white px-4 py-2 my-2 btn-border-radius"
                >
                  Read More
                </a>
              </div>
            </div>
          </div>
        </div>
        <div
          className="col-md-6 col-lg-6 col-xl-3 wow fadeIn"
          data-wow-delay="0.7s"
        >
          <div className="text-center border-info border bg-white service-item">
            <div className="service-content d-flex align-items-center justify-content-center p-4">
              <div className="service-content-inner">
                <div className="p-4">
                  <i className="fas fa-user-nurse fa-6x text-info" />
                </div>
                <p className="my-3">
                  Invites special guest speakers who are professionals to
                  conduct presentation on various topics related to each sector
                  in order to offer the students are well as lecturers more
                  important experiences and new ideas to supplementary and
                  enhance the knowledge that they have learnt from the
                  university.
                </p>
                <a
                  href="#"
                  className="btn btn-info text-white px-4 py-2 my-2 btn-border-radius"
                >
                  Read More
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
  {/* Service End */}
</>


    );
}

export default Service;