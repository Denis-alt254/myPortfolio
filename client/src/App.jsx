import { useEffect, useState } from 'react';

function App() {
  const [projects, setProjects] = useState([]);
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState(null);

  useEffect(() => {
    fetch('/api/projects')
      .then((response) => response.json())
      .then((data) => setProjects(data))
      .catch((error) => console.error('Unable to load projects:', error));
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatus(null);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const result = await response.json();

      if (!response.ok) {
        setStatus({ type: 'error', message: result.error || 'Unable to send message.' });
        return;
      }

      setStatus({ type: 'success', message: 'Message sent successfully!' });
      setForm({ name: '', email: '', message: '' });
    } catch (error) {
      console.error(error);
      setStatus({ type: 'error', message: 'Network error. Please try again later.' });
    }
  };

  return (
    <div className="app">
      <header className="header">
        <div className="brand">MyPortfolio V2</div>
      </header>

      <main>
        <section className="hero" id="aboutme">
          <h1>Hi, I’m Denis Kipkurui</h1>
          <p>Full-stack developer building React apps and PostgreSQL-backed APIs with Node and Express.</p>
        </section>

        <section className="section" id="education">
          <h2>Education</h2>
          <div className="card-grid">
            <article className="card">
              <h3>Zetech University</h3>
              <p>Bachelor of Science in Software Engineering with a focus on algorithms, databases, and software design.</p>
            </article>
            <article className="card">
              <h3>Power Learn Projects</h3>
              <p>Full-stack engineering training with practical web development and application-building experience.</p>
            </article>
          </div>
        </section>

        <section className="section" id="interests">
          <h2>Interests</h2>
          <p>I enjoy learning new technologies, working on open-source projects, and exploring web design and backend development.</p>
        </section>

        <section className="section" id="projects">
          <h2>Projects</h2>
          <div className="card-grid">
            {projects.map((project) => (
              <article className="card" key={project.id}>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <a href={project.link} target="_blank" rel="noreferrer">
                  View project
                </a>
              </article>
            ))}
          </div>
        </section>

        <section className="section" id="contactme">
          <h2>Contact Me</h2>
          <form className="contact-form" onSubmit={handleSubmit}>
            <label htmlFor="name">Your Name</label>
            <input id="name" name="name" value={form.name} onChange={handleChange} required />

            <label htmlFor="email">Your Email</label>
            <input id="email" name="email" type="email" value={form.email} onChange={handleChange} required />

            <label htmlFor="message">Message</label>
            <textarea id="message" name="message" rows="5" value={form.message} onChange={handleChange} required />

            <button type="submit">Send Message</button>
            {status && <p className={`status ${status.type}`}>{status.message}</p>}
          </form>
        </section>
      </main>
    </div>
  );
}

export default App;
