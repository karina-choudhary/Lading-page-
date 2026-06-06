import "./HelpSection.css";

function HelpSection() {
  return (
    <section className="help-section">
      <div className="container">
        <div className="row align-items-center">

          <div className="col-md-6 text-center">
            <img
              src="https://images.unsplash.com/photo-1517048676732-d65bc937f952"
              alt="team"
              className="help-img"
            />
          </div>

          <div className="col-md-6">
            <h2>
              See how we can
              <br />
              help you progress
            </h2>

            <p>
              We are a team of strategists, designers,
              communicators and researchers.
            </p>

            <a href="/">Read More →</a>
          </div>

        </div>
      </div>
    </section>
  );
}

export default HelpSection;