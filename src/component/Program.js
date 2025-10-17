import React from 'react';

function Program(props) {
    return (
        <>
  {/* Page Header Start */}
  <div
    className="container-fluid page-header py-5 wow fadeIn"
    data-wow-delay="0.1s"
  >
    <div className="container text-center py-5">
      <h1 className="display-2 text-white mb-4">Programs</h1>
      <nav aria-label="breadcrumb">
        <ol className="breadcrumb justify-content-center mb-0">
          <li className="breadcrumb-item">
            <a href="#">Home</a>
          </li>
          <li className="breadcrumb-item">
            <a href="#">Pages</a>
          </li>
          <li className="breadcrumb-item text-white" aria-current="page">
            Programs
          </li>
        </ol>
      </nav>
    </div>
  </div>
  {/* Page Header End */}
  {/* Programs Start */}
  <div className="container-fluid program  py-5">
    <div className="container py-5">
      <div
        className="mx-auto text-center wow fadeIn"
        data-wow-delay="0.1s"
        style={{ maxWidth: 700 }}
      >
        <h4 className="text-secondary mb-4 border-bottom border-info border-2 d-inline-block p-2 title-border-radius">
          Our Programs
        </h4>
        <h1 className="mb-5 display-3">
          Study program and tuition fee in our school{" "}
        </h1>
      </div>
      <div className="row g-5 justify-content-center">
        <div
          className="col-md-6 col-lg-6 col-xl-4 wow fadeIn"
          data-wow-delay="0.1s"
        >
          <div className="program-item rounded">
            <div className="program-img position-relative">
              <div className="overflow-hidden img-border-radius">
                <img
                  src="imge/bachelor.png"
                  className="img-fluid "
                  alt="Image"
                  style={{ width: 800, height: 290 }}
                />
              </div>
              <div className="px-4 py-2 bg-secondary text-white program-rate">
                $700
              </div>
            </div>
            <div className="program-text bg-white px-4 pb-3">
              <div className="program-text-inner">
                <a href="#" className="h4">
                  Bachelor Degree and Associate Degree{" "}
                </a>
                <p className="mt-3 mb-0">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec
                  sed purus consectetur,
                </p>
              </div>
            </div>
            <div className="program-teacher d-flex align-items-center border-top border-secondary bg-white px-4 py-3">
              <img
                src="imge/logo.png"
                className="img-fluid rounded-circle p-2 border border-secondary bg-white"
                alt="Image"
                style={{ width: 70, height: 70 }}
              />
              <div className="ms-3">
                <h6 className="mb-0 text-secondary">BELTEI </h6>
                <small>International University</small>
              </div>
            </div>
            <div className="d-flex justify-content-between px-4 py-2 bg-secondary text-secondary rounded-bottom">
              <small className="text-white">
                <i className="fas fa-book me-1" /> 10 Lessons
              </small>
              <small className="text-white">
                <i className="fas fa-clock me-1" /> 34 Credit
              </small>
            </div>
          </div>
        </div>
        <div
          className="col-md-6 col-lg-6 col-xl-4 wow fadeIn"
          data-wow-delay="0.3s"
        >
          <div className="program-item rounded">
            <div className="program-img position-relative">
              <div className="overflow-hidden img-border-radius">
                <img
                  src="imge/master.png"
                  className="img-fluid w-100"
                  alt="Image"
                  style={{ width: 800, height: 290 }}
                />
              </div>
              <div className="px-4 py-2 bg-secondary text-white program-rate">
                $1500
              </div>
            </div>
            <div className="program-text bg-white px-4 pb-3">
              <div className="program-text-inner">
                <a href="#" className="h4">
                  Master's Degree
                </a>
                <p className="mt-3 mb-0">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec
                  sed purus consectetur, consectetur adipiscing elit. Donec sed
                  purus
                </p>
              </div>
            </div>
            <div className="program-teacher d-flex align-items-center border-top border-secondary text-secondary bg-white px-4 py-3">
              <img
                src="imge/logo.png"
                className="img-fluid rounded-circle p-2 border border-secondary text-secondary bg-white"
                alt=""
                style={{ width: 70, height: 70 }}
              />
              <div className="ms-3">
                <h6 className="mb-0 text-secondary">BELTEI </h6>
                <small>International University </small>
              </div>
            </div>
            <div className="d-flex justify-content-between px-4 py-2 bg-secondary text-secondary rounded-bottom">
              <small className="text-white">
                <i className="fas fa-book me-1" /> 10 Lessons
              </small>
              <small className="text-white">
                <i className="fas fa-clock me-1" /> 34 Credit
              </small>
            </div>
          </div>
        </div>
        <div
          className="col-md-6 col-lg-6 col-xl-4 wow fadeIn"
          data-wow-delay="0.5s"
        >
          <div className="program-item rounded">
            <div className="program-img position-relative">
              <div className="overflow-hidden img-border-radius">
                <img
                  src="imge/doctor.png"
                  className="img-fluid w-100"
                  alt="Image"
                />
              </div>
              <div className="px-4 py-2 bg-secondary text-white program-rate">
                $2,500
              </div>
            </div>
            <div className="program-text bg-white px-4 pb-3">
              <div className="program-text-inner">
                <a href="#" className="h4">
                  Doctor's Degree
                </a>
                <p className="mt-3 mb-0">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec
                  sed purus consectetur, consectetur adipiscing elit. Donec sed
                  purus consectetur
                </p>
              </div>
            </div>
            <div className="program-teacher d-flex align-items-center border-top border-secondary text-secondary bg-white px-4 py-3">
              <img
                src="imge/logo.png"
                className="img-fluid rounded-circle p-2 border border-secondary bg-white"
                alt=""
                style={{ width: 70, height: 70 }}
              />
              <div className="ms-3">
                <h6 className="mb-0 text-se">BELTEI </h6>
                <small>International University</small>
              </div>
            </div>
            <div className="d-flex justify-content-between px-4 py-2 bg-secondary rounded-bottom">
              <small className="text-white">
                <i className="fas fa-book me-1" /> 8 Lessons
              </small>
              <small className="text-white">
                <i className="fas fa-clock me-1" /> 20 Credit
              </small>
            </div>
          </div>
        </div>
        <div
          className="d-inline-block text-center wow fadeIn"
          data-wow-delay="0.1s"
        >
          <a
            href="#"
            className="btn btn-secondary px-5 py-3 text-white btn-border-radius"
          >
            Vew All Programs
          </a>
        </div>
      </div>
    </div>
  </div>
  {/* Program End */}
  
  {/*table*/}
  <div className="container-fluid programta  py-5">
    <h4 className="text-secondary mb-4 border-bottom border-secondary border-2 d-inline-block p-2 title-border-radius">
      Our Faculty
    </h4>
    <table className="table table-hover">
      <thead>
        <tr>
          <th scope="col">#</th>
          <th scope="col">មហាវិទ្យាល័យ</th>
          <th scope="col">#</th>
          <th scope="col">មហាវិទ្យាល័យ</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <th scope="row">1</th>
          <td>មហាវិទ្យាល័យ គ្រប់គ្រងពាណិជ្ជកម្ម</td>
          <th scope="row">7</th>
          <td>មហាវិទ្យាល័យ ហិរញ្ញវត្ថុ និង ធនាគារ</td>
        </tr>
        <tr>
          <th scope="row">2</th>
          <td>មហាវិទ្យាល័យ សេដ្ឋកិច្ច</td>
          <th scope="row">8</th>
          <td>មហាវិទ្យាល័យ ច្បាប់</td>
        </tr>
        <tr>
          <th scope="row">3</th>
          <td>មហាវិទ្យាល័យ អប់រំ សិល្បៈ និងមនុស្សសាស្រ្ដ</td>
          <th scope="row">9</th>
          <td>មហាវិទ្យាល័យ ព័ត៌មានវិទ្យា និងវិទ្យាសាស្រ្ដ</td>
        </tr>
        <tr>
          <th scope="row">4</th>
          <td>មហាវិទ្យាល័យ ទេសចរណ៍ និងបដិសណ្ឋារកិច្ច</td>
          <th scope="row">10</th>
          <td>មហាវិទ្យាល័យ បច្ចេកវិទ្យាឌីជីថល និងទូរគមនាគមន៍</td>
        </tr>
        <tr>
          <th scope="row">5</th>
          <td>មហាវិទ្យាល័យ ស្ថាបត្យកម្ម</td>
          <th scope="row">11</th>
          <td>មហាវិទ្យាល័យ ទំនាក់ទំនងអន្តរជាតិ</td>
        </tr>
        <tr>
          <th scope="row">6</th>
          <td>មហាវិទ្យាល័យ វិស្វកម្ម</td>
          <th scope="row">12</th>
          <td colSpan={2}>មហាវិទ្យាល័យ អាកាសចរស៊ីវិល</td>
        </tr>
      </tbody>
    </table>
  </div>
  {/*table*/}


</>

    );
}

export default Program;