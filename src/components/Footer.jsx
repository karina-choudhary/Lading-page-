function Footer() {
  return (
    <footer
      style={{
        padding: "50px 20px",
        background: "#e4f0e4",
      }}
    >
      <div className="container">

        <h3>Elementum</h3>

        <div className="row mt-4">

          <div className="col-md-3">
            <h6>Company</h6>
            <p>About</p>
            <p>Services</p>
          </div>

          <div className="col-md-3">
            <h6>Support</h6>
            <p>Help</p>
            <p>Contact</p>
          </div>

          <div className="col-md-3">
            <h6>Social</h6>
            <p>Instagram</p>
            <p>LinkedIn</p>
          </div>

        </div>
      </div>
    </footer>
  );
}

export default Footer;