import "./Hero.css";

function Hero() {
  const members = [
    "https://randomuser.me/api/portraits/men/1.jpg",
    "https://randomuser.me/api/portraits/men/2.jpg",
    "https://randomuser.me/api/portraits/women/3.jpg",
    "https://randomuser.me/api/portraits/men/4.jpg",
    "https://randomuser.me/api/portraits/women/5.jpg",
    "https://randomuser.me/api/portraits/men/6.jpg",
    "https://randomuser.me/api/portraits/women/7.jpg",
  ];

  return (
    <section className="hero">
      <div className="container">

        <h1 className="hero-title">
          The thinkers and <br />
          doers were <span className="pink">changing</span>
          <br />
          the <span className="green">status</span> Quo with
        </h1>

        <p className="hero-text">
          We are a team of strategists, designers,
          communicators and researchers.
        </p>

        <div className="team-images">
          {members.map((img, index) => (
            <img key={index} src={img} alt="team" />
          ))}
        </div>

      </div>
    </section>
  );
}

export default Hero;