import logo from './logo.svg';
import './App.css';
import {BrowserRouter,Routes,Route} from "react-router-dom";
import Main from './component/Main';
import About from './component/About';
import Service from './component/Service';
import Program from './component/Program';
import Blog from './component/Blog';
import Team from './component/Team';
import Error from './component/Error';
import Contact from './component/Contact';
import Testimonail from './component/Testimonail';

function App() {
  return (
    <>
  {/* Navbar start */}
  <div
    className="container-fluid border-bottom bg-lightblue wow fadeIn"
    data-wow-delay="0.1s"
    style={{ backgroundColor: "#caf0f8" }}
  >
    <div
      className="container topbar bg-info d-none d-lg-block py-2"
      style={{ borderRadius: "0 40px" }}
    >
      <div className="d-flex justify-content-between">
        <div className="top-info ps-2">
          <small className="me-3">
            <i className="fas fa-map-marker-alt me-2 text-secondary" />{" "}
            <a href="#" className="text-white">
              {" "}
              Phnom Penh, Cambodia{" "}
            </a>
          </small>
          <small className="me-3">
            <i className="fas fa-envelope me-2 text-secondary" />
            <a href="#" className="text-white">
              info@beltei.edu.kh
            </a>
          </small>
        </div>
        <div className="top-link pe-2">
          <a href="" className="btn btn-light btn-sm-square rounded-circle">
            <i className="fab fa-facebook-f text-secondary" />
          </a>
          <a href="" className="btn btn-light btn-sm-square rounded-circle">
            <i className="fab fa-twitter text-secondary" />
          </a>
          <a href="" className="btn btn-light btn-sm-square rounded-circle">
            <i className="fab fa-instagram text-secondary" />
          </a>
          <a
            href=""
            className="btn btn-light btn-sm-square rounded-circle me-0"
          >
            <i className="fab fa-linkedin-in text-secondary" />
          </a>
        </div>
      </div>
    </div>
    <div className="container px-0">
      <nav className="navbar navbar-info navbar-expand-xl py-3">
        <a href="index.html" className="navbar-brand">
          <h1 className="text-white display-6">
            BELTEI<span className="text-secondary"> IU</span>
          </h1>
        </a>
        <button
          className="navbar-toggler py-2 px-3"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarCollapse"
        >
          <span className="fa fa-bars text-secondary" />
        </button>
        <div className="collapse navbar-collapse" id="navbarCollapse">
          <div className="navbar-nav mx-auto">
            <a href="/" className="nav-item nav-link active">
              Home
            </a>
            <a href="/about" className="nav-item nav-link">
              About
            </a>
            <a href="/service" className="nav-item nav-link">
              Services
            </a>
            <a href="/program" className="nav-item nav-link">
              Programs
            </a>
            
            <div className="nav-item dropdown">
              <a
                href="#"
                className="nav-link dropdown-toggle"
                data-bs-toggle="dropdown"
              >
                Pages
              </a>
              <div className="dropdown-menu m-0 bg-secondary rounded-0">
                <a href="/blog" className="dropdown-item">
                  Our Blog
                </a>
                <a href="/team" className="dropdown-item">
                  Our Team
                </a>
                <a href="/testimonail" className="dropdown-item">
                  Testimonail
                </a>
                <a href="/404" className="dropdown-item">
                  404 Page
                </a>
              </div>
            </div>
            <a href="/contact" className="nav-item nav-link">
              Contact
            </a>
          </div>
          <div className="d-flex me-4">
            <div
              id="phone-tada"
              className="d-flex align-items-center justify-content-center"
            >
              <a
                href=""
                className="position-relative wow tada"
                data-wow-delay=".9s"
              >
                <i className="fa fa-phone-alt text-info fa-2x me-4" />
                <div
                  className="position-absolute"
                  style={{ top: "-7px", left: 20 }}
                >
                  <span>
                    <i className="fa fa-comment-dots text-secondary" />
                  </span>
                </div>
              </a>
            </div>
            <div className="d-flex flex-column pe-3 border-end border-secondary">
              <span className="text-secondary">Have any questions?</span>
              <a href="#">
                <span className="text-secondary">Free: + 078 555 507</span>
              </a>
            </div>
          </div>
          <button
            className="btn-search btn btn-secondary btn-md-square rounded-circle"
            data-bs-toggle="modal"
            data-bs-target="#searchModal"
          >
            <i className="fas fa-search text-white" />
          </button>
        </div>
      </nav>
    </div>
  </div>
  {/* Navbar End */}
  {/* Modal Search Start */}
  <div
    className="modal fade"
    id="searchModal"
    tabIndex={-1}
    aria-labelledby="exampleModalLabel"
    aria-hidden="true"
  >
    <div className="modal-dialog modal-fullscreen">
      <div className="modal-content rounded-0">
        <div className="modal-header">
          <h5 className="modal-title" id="exampleModalLabel">
            Search by keyword
          </h5>
          <button
            type="button"
            className="btn-close"
            data-bs-dismiss="modal"
            aria-label="Close"
          />
        </div>
        <div className="modal-body d-flex align-items-center">
          <div className="input-group w-75 mx-auto d-flex">
            <input
              type="search"
              className="form-control p-3"
              placeholder="keywords"
              aria-describedby="search-icon-1"
            />
            <span id="search-icon-1" className="input-group-text p-3">
              <i className="fa fa-search" />
            </span>
          </div>
        </div>
      </div>
    </div>
  </div>
  {/* Modal Search End */}
  <section>
    <BrowserRouter>
      <Routes>
        <Route index element={<Main/>}/>
        <Route path="/about" element={<About />} />
        <Route path="/service" element={<Service />} />
        <Route path="/program" element={<Program />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/team" element={<Team />} />
        <Route path="/404" element={<Error />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/testimonail" element={<Testimonail />} />
      </Routes>
    </BrowserRouter>
  </section>
  {/* Footer Start */}
  <div className="container-fluid footer py-5 wow fadeIn" data-wow-delay="0.1s">
    <div className="container py-5">
      <div className="row g-5">
        <div className="col-md-6 col-lg-4 col-xl-3">
          <div className="footer-item">
            <h2 className="fw-bold mb-3">
              <span className="text-secondary mb-0">BELTEI</span>
              <span className="text-secondary">IU</span>
            </h2>
            <p className="mb-4">
              {" "}
              BELTEI IU is a private educational school that offers a variety of
              higher education services, including bridging courses, bachelor's
              degrees, and doctor's degrees.
            </p>
            <div className="border border-secondary p-3 rounded bg-info-subtle">
              <h5 className="mb-3">Newsletter</h5>
              <div
                className="position-relative mx-auto border border-secondary rounded"
                style={{ maxWidth: 400 }}
              >
                <input
                  className="form-control border-0 w-100 py-3 ps-4 pe-5"
                  type="text"
                  placeholder="Your email"
                />
                <button
                  type="button"
                  className="btn btn-secondary py-2 position-absolute top-0 end-0 mt-2 me-2 text-white"
                >
                  SignUp
                </button>
              </div>
            </div>
          </div>
        </div>
        <div className="col-md-6 col-lg-4 col-xl-3">
          <div className="footer-item">
            <div
              className="d-flex flex-column p-4 ps-5 text-dark border border-secondary"
              style={{ borderRadius: "50% 20% / 10% 40%" }}
            >
              <p>Weekday</p>
              <p>Morning: 8am to 11:15pm</p>
              <p>Afternoon: 2pm to 5:15pm</p>
              <p>Evening: 5:30pm to 8:15pm</p>
              <p>Weekend</p>
              <p>Saturday: 8am to 5pm</p>
              <p className="mb-0">Sunday: 8am to 5pm</p>
            </div>
          </div>
        </div>
        <div className="col-md-6 col-lg-4 col-xl-3">
          <div className="footer-item">
            <h4 className="text-secondary mb-4 border-bottom border-secondary border-2 d-inline-block p-2 title-border-radius">
              LOCATION
            </h4>
            <div className="d-flex flex-column align-items-start">
              <a href="" className="text-body mb-4">
                <i className="fa fa-map-marker-alt text-secondary me-2" />
                #21, Street 360, Phnom Penh, Cambodia
              </a>
              <a href="" className="text-start rounded-0 text-body mb-4">
                <i className="fa fa-phone-alt text-secondary me-2" /> (+855) 078
                555 507
              </a>
              <a href="" className="text-start rounded-0 text-body mb-4">
                <i className="fas fa-envelope text-secondary me-2" />{" "}
                info@beltei.edu.kh
              </a>
              <a href="" className="text-start rounded-0 text-body mb-4">
                <i className="fa fa-clock text-secondary me-2" /> 26/7 Hours
                Service
              </a>
              <div className="footer-icon d-flex">
                <a
                  className="btn btn-secondary btn-sm-square me-3 rounded-circle text-white"
                  href=""
                >
                  <i className="fab fa-facebook-f" />
                </a>
                <a
                  className="btn btn-secondary btn-sm-square me-3 rounded-circle text-white"
                  href=""
                >
                  <i className="fab fa-twitter" />
                </a>
                <a
                  href="#"
                  className="btn btn-secondary btn-sm-square me-3 rounded-circle text-white"
                >
                  <i className="fab fa-instagram" />
                </a>
                <a
                  href="#"
                  className="btn btn-secondary btn-sm-square rounded-circle text-white"
                >
                  <i className="fab fa-linkedin-in" />
                </a>
              </div>
            </div>
          </div>
        </div>
        <div className="col-md-6 col-lg-4 col-xl-3">
          <div className="footer-item">
            <h4 className="text-secondary mb-4 border-bottom border-secondary border-2 d-inline-block p-2 title-border-radius">
              OUR GALLARY
            </h4>
            <div className="row g-3">
              <div className="col-4">
                <div className="footer-galary-img rounded-circle border border-secondary">
                  <img
                    src="imge/gal1.jpg"
                    className="img-fluid rounded-circle p-2"
                    alt=""
                  />
                </div>
              </div>
              <div className="col-4">
                <div className="footer-galary-img rounded-circle border border-secondary">
                  <img
                    src="imge/gal2.jpg"
                    className="img-fluid rounded-circle p-2"
                    alt=""
                  />
                </div>
              </div>
              <div className="col-4">
                <div className="footer-galary-img rounded-circle border border-secondary">
                  <img
                    src="imge/gal3.jpg"
                    className="img-fluid rounded-circle p-2"
                    alt=""
                  />
                </div>
              </div>
              <div className="col-4">
                <div className="footer-galary-img rounded-circle border border-secondary">
                  <img
                    src="imge/gal4.jpg"
                    className="img-fluid rounded-circle p-2"
                    alt=""
                  />
                </div>
              </div>
              <div className="col-4">
                <div className="footer-galary-img rounded-circle border border-secondary">
                  <img
                    src="imge/gal3.jpg"
                    className="img-fluid rounded-circle p-2"
                    alt=""
                  />
                </div>
              </div>
              <div className="col-4">
                <div className="footer-galary-img rounded-circle border border-secondary">
                  <img
                    src="imge/gal6.jpg"
                    className="img-fluid rounded-circle p-2"
                    alt=""
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
  {/* Footer End */}
  {/* Copyright Start */}
  <div className="container-fluid copyright bg-dark py-4">
    <div className="container">
      <div className="row">
        <div className="col-md-6 text-center text-md-start mb-3 mb-md-0">
          <span className="text-white">
            <a href="#">
              <i className="fas fa-copyright text-white me-2" />
              Your Site Name
            </a>
            , All right reserved.
          </span>
        </div>
        <div className="col-md-6 my-auto text-center text-md-end text-white">
          {/*/*** This template is free as long as you keep the below author’s credit link/attribution link/backlink. *** /*/}
          {/*/*** If you'd like to use the template without the below author’s credit link/attribution link/backlink, *** /*/}
          {/*/*** you can purchase the Credit Removal License from "https://htmlcodex.com/credit-removal". *** /*/}
          Designed By{" "}
          <a className="border-bottom" href="https://htmlcodex.com">
            HTML Codex
          </a>{" "}
          Distributed By{" "}
          <a clas="border-bottom" href="https://themewagon.com">
            ThemeWagon
          </a>
        </div>
      </div>
    </div>
  </div>
  {/* Copyright End */}
  {/* Back to Top */}
  <a
    href="#"
    className="btn btn-secondary border-3 border-secondary rounded-circle back-to-top"
  >
    <i className="fa fa-arrow-up" />
  </a>
</>

  );
}

export default App;
