import "./Services.css";

function Services() {
  const services = [
    "Collaborative & Partnership",
    "We talk about our weight",
    "Piloting digital confidence",
  ];

  return (
    <section className="services">
      <div className="container">

        <h2 className="services-title">
          What we can offer you!
        </h2>

        {services.map((item, index) => (
          <div className="service-item" key={index}>
            <span>{item}</span>
            <span>↗</span>
          </div>
        ))}

      </div>
    </section>
  );
}

export default Services;