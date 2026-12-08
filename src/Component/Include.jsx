import "../CSS/Include.css";

function IncludeCard() {
  return (
    <div  id="services" className="include-card">
      <h3>Authentication Templates</h3>

      <p>
        Beautiful login and signup forms with real-time validation,
        error handling, and seamless localStorage integration.
      </p>
    </div>
  );
}

function Include() {
  return (
    <section className="include-section">

      <h2>What's Included</h2>

      <div className="include-grid">
        <IncludeCard />
        <IncludeCard />
        <IncludeCard />
        <IncludeCard />
        <IncludeCard />
        <IncludeCard />
      </div>

    </section>
  );
}

export default Include;