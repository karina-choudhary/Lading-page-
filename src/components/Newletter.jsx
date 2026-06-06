function Newsletter() {
  return (
    <section
      style={{
        background: "#e4f0e4",
        padding: "80px 20px",
        textAlign: "center",
      }}
    >
      <h2>Subscribe to our newsletter</h2>

      <div className="mt-4">
        <input
          type="email"
          placeholder="Enter email"
          style={{
            padding: "12px",
            width: "250px",
            marginRight: "10px",
          }}
        />

        <button className="btn btn-dark">
          Subscribe
        </button>
      </div>
    </section>
  );
}

export default Newsletter;
