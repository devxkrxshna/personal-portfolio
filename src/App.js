import React from 'react';
import './App.css';

function App() {
  return (
    <div className="App">
      <Header />
      <About />
      <Skills />
      <Projects />
      <Contact />
    </div>
  );
}

function Header() {
  return (
    <header className="header">
      <h1>Devi Krishna K R</h1>
      <p>Python developer</p>
    </header>
  );
}

function About() {
  return (
    <section className="about">
      <h2>About Me</h2>
      <p>I'm a passionate developer learning React and building amazing web experiences.</p>
    </section>
  );
}

function Skills() {
  const skills = ['JavaScript', 'React', 'HTML', 'CSS'];
  
  return (
    <section className="skills">
      <h2>Skills</h2>
      <div className="skills-list">
        {skills.map((skill, index) => (
          <span key={index} className="skill-item">{skill}</span>
        ))}
      </div>
    </section>
  );
}

function Projects() {
  const projects = [
    { name: 'Portfolio Website', description: 'My personal portfolio built with React' },
    { name: 'Todo App', description: 'A simple todo application' }
  ];

  return (
    <section className="projects">
      <h2>Projects</h2>
      <div className="projects-grid">
        {projects.map((project, index) => (
          <div key={index} className="project-card">
            <h3>{project.name}</h3>
            <p>{project.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="contact">
      <h2>Contact Me</h2>
      <p>Email: your.email@example.com</p>
      <p>LinkedIn: your-linkedin-profile</p>
    </section>
  );
}

export default App;