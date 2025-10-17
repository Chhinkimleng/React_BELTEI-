import React from 'react';

function Blog(props) {
    return (
        <>
  {/* Page Header Start */}
  <div
    className="container-fluid page-header py-5 wow fadeIn"
    data-wow-delay="0.1s"
  >
    <div className="container text-center py-5">
      <h1 className="display-2 text-white mb-4">Our Blog</h1>
      <nav aria-label="breadcrumb">
        <ol className="breadcrumb justify-content-center mb-0">
          <li className="breadcrumb-item">
            <a href="#">Home</a>
          </li>
          <li className="breadcrumb-item">
            <a href="#">Pages</a>
          </li>
          <li className="breadcrumb-item text-white" aria-current="page">
            Our Blog
          </li>
        </ol>
      </nav>
    </div>
  </div>
  {/* Page Header End */}
  
  {/* Blog Start*/}
  <div className="container-fluid blog py-5">
    <div className="container py-5">
      <div
        className="mx-auto text-center wow fadeIn"
        data-wow-delay="0.1s"
        style={{ maxWidth: 600 }}
      >
        <h4 className="text-secondary mb-4 border-bottom border-secondary border-2 d-inline-block p-2 title-border-radius">
          Latest News &amp; Blog
        </h4>
        <h1 className="mb-5 display-3">Some activities in our university</h1>
      </div>
      <div className="row g-5 justify-content-center">
        <div
          className="col-md-6 col-lg-6 col-xl-4 wow fadeIn"
          data-wow-delay="0.1s"
        >
          <div className="blog-item rounded-bottom">
            <div className="blog-img overflow-hidden position-relative img-border-radius">
              <img
                src="imge/practial.png"
                className="img-fluid w-100"
                alt="Image"
                style={{ width: 800, height: 297 }}
              />
            </div>
            <div className="d-flex justify-content-between px-4 py-3 bg-white border-bottom border-secondary blog-date-comments"></div>
            <div className="blog-content d-flex align-items-center px-4 py-3 bg-white"></div>
            <div className="px-4 pb-4 bg-white rounded-bottom">
              <div className="blog-text-inner">
                <a href="#" className="h4">
                  Our university practical traning
                </a>
                <p className="mt-3 mb-4">
                  Practice to gain more experiences.
                </p>
              </div>
              <div className="text-center">
                <a
                  href="#"
                  className="btn btn-secondary text-white px-4 py-2 mb-3 btn-border-radius"
                >
                  View Details
                </a>
              </div>
            </div>
          </div>
        </div>
        <div
          className="col-md-6 col-lg-6 col-xl-4 wow fadeIn"
          data-wow-delay="0.3s"
        >
          <div className="blog-item rounded-bottom">
            <div className="blog-img overflow-hidden position-relative img-border-radius">
              <img
                src="imge/com.png"
                className="img-fluid w-100"
                alt="Image"
                style={{ width: 800, height: 300 }}
              />
            </div>
            <div className="d-flex justify-content-between px-4 py-3 border-bottom border-secondary blog-date-comments bg-white"></div>
            <div className="blog-content d-flex align-items-center px-4 py-3 bg-white"></div>
            <div className="px-4 pb-4 bg-white rounded-bottom">
              <div className="blog-text-inner">
                <a href="#" className="h4">
                  Compitisive
                </a>
                <p className="mt-3 mb-4">
                  In every semester we alway have compitation for our students
                  to express theirpotential.
                </p>
              </div>
              <div className="text-center">
                <a
                  href="#"
                  className="btn btn-secondary text-white px-4 py-2 mb-3 btn-border-radius"
                >
                  View Details
                </a>
              </div>
            </div>
          </div>
        </div>
        <div
          className="col-md-6 col-lg-6 col-xl-4 wow fadeIn"
          data-wow-delay="0.5s"
        >
          <div className="blog-item rounded-bottom">
            <div className="blog-img overflow-hidden position-relative img-border-radius">
              <img
                src="imge/field.png"
                className="img-fluid w-100"
                alt="Image"
                style={{ width: 800, height: 300 }}
              />
            </div>
            <div className="d-flex justify-content-between px-4 py-3 bg-white border-bottom border-secondary blog-date-comments"></div>
            <div className="blog-content d-flex align-items-center px-4 py-3 bg-white"></div>
            <div className="px-4 pb-4 bg-white rounded-bottom">
              <div className="blog-text-inner">
                <a href="#" className="h4">
                  Field trip{" "}
                </a>
                <p className="mt-3 mb-4">
                  In the end of the semester we have field trip to everywhere in
                  Cambodia to historical area.
                </p>
              </div>
              <div className="text-center">
                <a
                  href="#"
                  className="btn btn-secondary text-white px-4 py-2 mb-3 btn-border-radius"
                >
                  View Details
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
  {/* Blog End*/}
</>

    );
}

export default Blog;