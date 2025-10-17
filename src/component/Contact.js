import React from 'react';

function Contact(props) {
    return (
        <>
  {/* Contact Start */}
  <div className="container-fluid py-5">
    <div className="container py-5">
      <div className="p-5 bg-info rounded">
        <div
          className="mx-auto text-center wow fadeIn"
          data-wow-delay="0.1s"
          style={{ maxWidth: 700 }}
        >
          <h4 className="text-secondary mb-4 border-bottom border-secondary border-2 d-inline-block p-2 title-border-radius">
            Contact Us
          </h4>
          <h1 className="display-3">Contact For Any Query</h1>
          <p className="mb-5">
            The contact form is currently inactive. Get a functional and working
            contact form with Ajax &amp; PHP in a few minutes. Just copy and
            paste the files, add a little code and you're done.{" "}
            <a href="https://htmlcodex.com/contact-form">Download Now</a>.
          </p>
        </div>
        <div className="row g-5 mb-5">
          <div className="col-lg-4 wow fadeIn" data-wow-delay="0.1s">
            <div className="d-flex w-100 border border-secondary p-4 rounded bg-white">
              <i className="fas fa-map-marker-alt fa-2x text-secondary me-4" />
              <div className="">
                <h4>Address</h4>
                <p className="mb-2">#21, Phnom Penh, Cambodia</p>
              </div>
            </div>
          </div>
          <div className="col-lg-4 wow fadeIn" data-wow-delay="0.3s">
            <div className="d-flex w-100 border border-secondary p-4 rounded bg-white">
              <i className="fas fa-envelope fa-2x text-secondary me-4" />
              <div className="">
                <h4>Mail Us</h4>
                <p className="mb-2">info@beltei.edu.kh</p>
              </div>
            </div>
          </div>
          <div className="col-lg-4 wow fadeIn" data-wow-delay="0.5s">
            <div className="d-flex w-100 border border-secondary p-4 rounded bg-white">
              <i className="fa fa-phone-alt fa-2x text-secondary me-4" />
              <div className="">
                <h4>Telephone</h4>
                <p className="mb-2">(+855) 078 555 507</p>
              </div>
            </div>
          </div>
        </div>
        <div className="row g-5">
          <div className="col-lg-6 wow fadeIn" data-wow-delay="0.3s">
            <form action="">
              <input
                type="text"
                className="w-100 form-control py-3 mb-5 border-secondary"
                placeholder="Your Name"
              />
              <input
                type="email"
                className="w-100 form-control py-3 mb-5 border-secondary"
                placeholder="Enter Your Email"
              />
              <textarea
                className="w-100 form-control mb-5 border-secondary"
                rows={8}
                cols={10}
                placeholder="Your Message"
                defaultValue={""}
              />
              <button
                className="w-100 btn btn-secondary form-control py-3 border-secondary text-white bg-secondary"
                type="submit"
              >
                Submit
              </button>
            </form>
          </div>
          <div className="col-lg-6 wow fadeIn" data-wow-delay="0.5s">
            
            <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3909.3786770696133!2d104.82065607441662!3d11.5246702886733!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31094fbd312449f5%3A0xaf3393bc9eda7678!2sBELTEI%20International%20University%20(Campus%202%2C%20Chaom%20Chao%20Flyover)!5e0!3m2!1sen!2skh!4v1733482018280!5m2!1sen!2skh"
            width={500}
            height={500}
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />



            
          </div>
        </div>
      </div>
    </div>
  </div>
  {/* Contact End */}
</>

    );
}

export default Contact;