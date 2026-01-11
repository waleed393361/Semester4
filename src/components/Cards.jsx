export default function Cards() {
  const projects = ["Project 1", "Project 2", "Project 3"];
  return (
    <section className="cards" id="projects">
      <h2>Our Projects</h2>
      <div className="card-container">
        {projects.map((proj, i) => (
          <div className="card" key={i}>{proj}</div>
        ))}
      </div>
    </section>
  );
}
