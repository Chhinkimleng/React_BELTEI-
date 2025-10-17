import React from 'react';

function Testimonail(props) {
    return (
        <>
  {/* Testimonial Start */}
  <div className="container-fluid testimonial py-5">
    <div className="container py-5">
      <div
        className="mx-auto text-center wow fadeIn"
        data-wow-delay="0.1s"
        style={{ maxWidth: 700 }}
      >
        <h4 className="text-primary mb-4 border-bottom border-primary border-2 d-inline-block p-2 title-border-radius">
          Our Testimonials
        </h4>
        <h1 className="mb-5 display-3">Parents Say About Us</h1>
      </div>
      <div
        className="owl-carousel testimonial-carousel wow fadeIn"
        data-wow-delay="0.3s"
      >
        <div className="testimonial-item img-border-radius bg-light border border-primary p-4">
          <div className="p-4 position-relative">
            <i
              className="fa fa-quote-right fa-2x text-primary position-absolute"
              style={{ top: 15, right: 15 }}
            />
            <div className="d-flex align-items-center">
              <div className="border border-primary bg-white rounded-circle">
                <img
                  src="img/testimonial-2.jpg"
                  className="rounded-circle p-2"
                  style={{
                    width: 80,
                    height: 80,
                    borderStyle: "dotted",
                    borderColor: "var(--bs-primary)"
                  }}
                  alt=""
                />
              </div>
              <div className="ms-4">
                <h4 className="text-dark">Client Name</h4>
                <p className="m-0 pb-3">Profession</p>
                <div className="d-flex pe-5">
                  <i className="fas fa-star text-primary" />
                  <i className="fas fa-star text-primary" />
                  <i className="fas fa-star text-primary" />
                  <i className="fas fa-star text-primary" />
                  <i className="fas fa-star text-primary" />
                </div>
              </div>
            </div>
            <div className="border-top border-primary mt-4 pt-3">
              <p className="mb-0">
                Lorem Ipsum is simply dummy text of the printing Ipsum has been
                the industry's standard dummy text ever since the 1500s,
              </p>
            </div>
          </div>
        </div>
        <div className="testimonial-item img-border-radius bg-light border border-primary p-4">
          <div className="p-4 position-relative">
            <i
              className="fa fa-quote-right fa-2x text-primary position-absolute"
              style={{ top: 15, right: 15 }}
            />
            <div className="d-flex align-items-center">
              <div className="border border-primary bg-white rounded-circle">
                <img
                  src="img/testimonial-2.jpg"
                  className="rounded-circle p-2"
                  style={{
                    width: 80,
                    height: 80,
                    borderStyle: "dotted",
                    borderColor: "var(--bs-primary)"
                  }}
                  alt=""
                />
              </div>
              <div className="ms-4">
                <h4 className="text-dark">Client Name</h4>
                <p className="m-0 pb-3">Profession</p>
                <div className="d-flex pe-5">
                  <i className="fas fa-star text-primary" />
                  <i className="fas fa-star text-primary" />
                  <i className="fas fa-star text-primary" />
                  <i className="fas fa-star text-primary" />
                  <i className="fas fa-star text-primary" />
                </div>
              </div>
            </div>
            <div className="border-top border-primary mt-4 pt-3">
              <p className="mb-0">
                Lorem Ipsum is simply dummy text of the printing Ipsum has been
                the industry's standard dummy text ever since the 1500s,
              </p>
            </div>
          </div>
        </div>
        <div className="testimonial-item img-border-radius bg-light border border-primary p-4">
          <div className="p-4 position-relative">
            <i
              className="fa fa-quote-right fa-2x text-primary position-absolute"
              style={{ top: 15, right: 15 }}
            />
            <div className="d-flex align-items-center">
              <div className="border border-primary bg-white rounded-circle">
                <img
                  src="img/testimonial-2.jpg"
                  className="rounded-circle p-2"
                  style={{
                    width: 80,
                    height: 80,
                    borderStyle: "dotted",
                    borderColor: "var(--bs-primary)"
                  }}
                  alt=""
                />
              </div>
              <div className="ms-4">
                <h4 className="text-dark">Client Name</h4>
                <p className="m-0 pb-3">Profession</p>
                <div className="d-flex pe-5">
                  <i className="fas fa-star text-primary" />
                  <i className="fas fa-star text-primary" />
                  <i className="fas fa-star text-primary" />
                  <i className="fas fa-star text-primary" />
                  <i className="fas fa-star text-primary" />
                </div>
              </div>
            </div>
            <div className="border-top border-primary mt-4 pt-3">
              <p className="mb-0">
                Lorem Ipsum is simply dummy text of the printing Ipsum has been
                the industry's standard dummy text ever since the 1500s,
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
  {/* Testimonial End */}
</>

    );
}

export default Testimonail;