import "./About.css";

function About() {
  return (
    <section className="about-section">
      <div className="container">

        <div className="row align-items-center">

          <div className="col-md-5">
            <h2>
              Tomorrow should <br />
              be better than today
            </h2>

            <p>
              We are a team of strategists, designers,
              communicators and researchers.
            </p>

            <a href="/">Read More →</a>
          </div>

          <div className="col-md-7 text-center">
            <img
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f"
              alt="meeting"
              className="about-img"
            />
          </div>

        </div>

      </div>
    </section>
  );
}

export default About;