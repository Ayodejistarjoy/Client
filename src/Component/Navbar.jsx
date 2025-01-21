
import 'bootstrap/dist/css/bootstrap.min.css'; 
import 'bootstrap/dist/js/bootstrap.bundle.min';
import '../Styles/Navbar.css'



const Navbar = () => {
  return (
    <>
 <nav style={{position: 'fixed', top: '0', width: '100%'}} className="navbar navbar-expand-lg  bg-dark">
        <div className="container-fluid">
          <a className="navbar-brand text-light fw-bolder" href="#">Card Checker</a>
          <button className="navbar-toggler bg-white" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavAltMarkup" aria-controls="navbarNavAltMarkup" aria-expanded="false" aria-label="Toggle navigation">
            <span className="navbar-toggler-icon "></span>
          </button>
          <div className="collapse navbar-collapse mx-auto " id="navbarNavAltMarkup">
            <div className="navbar-nav mx-auto gap-lg-5 gap-sm-0 ">
              <a className="nav-link active text-light" aria-current="page" href="/amazon">Amazon</a>
              <a className="nav-link active text-light" aria-current="page" href="/apple">Apple</a>
              <a className="nav-link active text-light" aria-current="page" href="/ebay">Ebay</a>
              <a className="nav-link active text-light" aria-current="page" href="/google">Google Play</a>
              <a className="nav-link active text-light" aria-current="page" href="/sephora">Saphora</a>
              <a className="nav-link active text-light" aria-current="page" href="/razer">Razer</a>
              <a className="nav-link active text-light" aria-current="page" href="/visa">Visa</a>
            </div>
          </div>
        </div>
      </nav>
    </>
  )
}

export default Navbar