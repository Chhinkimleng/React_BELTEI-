import React from 'react';

function Team(props) {
    return (
        <>
  {/* Page Header Start */}
  <div
    className="container-fluid page-header py-5 wow fadeIn"
    data-wow-delay="0.1s"
  >
    <div className="container text-center py-5">
      <h1 className="display-2 text-white mb-4">Our Team</h1>
      <nav aria-label="breadcrumb">
        <ol className="breadcrumb justify-content-center mb-0">
          <li className="breadcrumb-item">
            <a href="#">Home</a>
          </li>
          <li className="breadcrumb-item">
            <a href="#">Pages</a>
          </li>
          <li className="breadcrumb-item text-white" aria-current="page">
            Our Team
          </li>
        </ol>
      </nav>
    </div>
  </div>
  {/* Page Header End */}
  {/* Team Start*/}
  <div className="container-fluid team py-5">
    <div className="container py-5">
      <div
        className="mx-auto text-center wow fadeIn"
        data-wow-delay="0.1s"
        style={{ maxWidth: 600 }}
      >
        <h4 className="text-secondary mb-4 border-bottom border-secondary border-2 d-inline-block p-2 title-border-radius">
          Our Team
        </h4>
        <h1 className="mb-5 display-3">Meet With Our Expert Teacher</h1>
      </div>
      <div className="row g-5 justify-content-center">
        <div
          className="col-md-6 col-lg-4 col-xl-3 wow fadeIn"
          data-wow-delay="0.1s"
        >
          <div className="team-item border border-secondary img-border-radius overflow-hidden">
            <img src="imge/teacher1.png" className="img-fluid w-100" alt="" />
            <div className="team-icon d-flex align-items-center justify-content-center">
              <a
                className="share btn btn-secondary btn-md-square text-white rounded-circle me-3"
                href=""
              >
                <i className="fas fa-share-alt" />
              </a>
              <a
                className="share-link btn btn-secondary btn-md-square text-white rounded-circle me-3"
                href=""
              >
                <i className="fab fa-facebook-f" />
              </a>
              <a
                className="share-link btn btn-secondary btn-md-square text-white rounded-circle me-3"
                href=""
              >
                <i className="fab fa-twitter" />
              </a>
              <a
                className="share-link btn btn-secondary btn-md-square text-white rounded-circle"
                href=""
              >
                <i className="fab fa-instagram" />
              </a>
            </div>
            <div className="team-content text-center py-3">
              <h4 className="text-secondary">Faculty of</h4>
              <h4 className="text-secondary">Information technology</h4>
            </div>
          </div>
        </div>
        <div
          className="col-md-6 col-lg-4 col-xl-3 wow fadeIn"
          data-wow-delay="0.3s"
        >
          <div className="team-item border border-secondary img-border-radius overflow-hidden">
            <img src="imge/teacher2.png" className="img-fluid w-100" alt="" />
            <div className="team-icon d-flex align-items-center justify-content-center">
              <a
                className="share btn btn-secondary btn-md-square text-white rounded-circle me-3"
                href=""
              >
                <i className="fas fa-share-alt" />
              </a>
              <a
                className="share-link btn btn-secondary btn-md-square text-white rounded-circle me-3"
                href=""
              >
                <i className="fab fa-facebook-f" />
              </a>
              <a
                className="share-link btn btn-secondary btn-md-square text-white rounded-circle me-3"
                href=""
              >
                <i className="fab fa-twitter" />
              </a>
              <a
                className="share-link btn btn-secondary btn-md-square text-white rounded-circle"
                href=""
              >
                <i className="fab fa-instagram" />
              </a>
            </div>
            <div className="team-content text-center py-3">
              <h4 className="text-secondary">Faculty of</h4>
              <h4 className="text-secondary">Education art and humanitie</h4>
            </div>
          </div>
        </div>
        <div
          className="col-md-6 col-lg-4 col-xl-3 wow fadeIn"
          data-wow-delay="0.5s"
        >
          <div className="team-item border border-secondary img-border-radius overflow-hidden">
            <img src="imge/teacher3.png" className="img-fluid w-100" alt="" />
            <div className="team-icon d-flex align-items-center justify-content-center">
              <a
                className="share btn btn-secondary btn-md-square text-white rounded-circle me-3"
                href=""
              >
                <i className="fas fa-share-alt" />
              </a>
              <a
                className="share-link btn btn-secondary btn-md-square text-white rounded-circle me-3"
                href=""
              >
                <i className="fab fa-facebook-f" />
              </a>
              <a
                className="share-link btn btn-secondary btn-md-square text-white rounded-circle me-3"
                href=""
              >
                <i className="fab fa-twitter" />
              </a>
              <a
                className="share-link btn btn-secondary btn-md-square text-white rounded-circle"
                href=""
              >
                <i className="fab fa-instagram" />
              </a>
            </div>
            <div className="team-content text-center py-3">
              <h4 className="text-secondary">Faculty of</h4>
              <h4 className="text-secondary">
                Engineering and achitecher <br />
              </h4>
            </div>
          </div>
        </div>
        <div
          className="col-md-6 col-lg-4 col-xl-3 wow fadeIn"
          data-wow-delay="0.7s"
        >
          <div className="team-item border border-secondary img-border-radius overflow-hidden">
            <img src="imge/teacher4.png" className="img-fluid w-100" alt="" />
            <div className="team-icon d-flex align-items-center justify-content-center">
              <a
                className="share btn btn-secondary btn-md-square text-white rounded-circle me-3"
                href=""
              >
                <i className="fas fa-share-alt" />
              </a>
              <a
                className="share-link btn btn-secondary btn-md-square text-white rounded-circle me-3"
                href=""
              >
                <i className="fab fa-facebook-f" />
              </a>
              <a
                className="share-link btn btn-secondary btn-md-square text-white rounded-circle me-3"
                href=""
              >
                <i className="fab fa-twitter" />
              </a>
              <a
                className="share-link btn btn-secondary btn-md-square text-white rounded-circle"
                href=""
              >
                <i className="fab fa-instagram" />
              </a>
            </div>
            <div className="team-content text-center py-3">
              <h4 className="text-secondary">Faculty of</h4>
              <h4 className="text-secondary">Business Administration</h4>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
  {/* Team End*/}
</>

    );
}

export default Team;