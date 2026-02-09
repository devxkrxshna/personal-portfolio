import React from 'react';
import './App.css';

function App() {
  return (
    <div className="App">
      <Header />
      <About />
      <Experience />
      <Organizations />
      <Publications />
      <Awards />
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
      <p>Full stack developer</p>
    </header>
  );
}

function About() {
  return (
    <section className="about">
      <h2>About Me</h2>
      <p>Software Engineer with 2+ years of experience in developing scalable backend systems and productizing AI-driven automation solutions. Proficient in Python, FastAPI, LLM orchestration, and RAG-based architectures, with hands-on experience in React.</p>
    </section>
  );
}

function Skills() {
  const skillCategories = [
    {
      category: 'Programming Languages',
      skills: ['Python']
    },
    {
      category: 'Backend & Web Frameworks',
      skills: ['FastAPI', 'RESTful API design & integration']
    },
    {
      category: 'Databases & Data Modeling',
      skills: ['MySQL', 'MongoDB', 'RDBMS', 'Schema design & query optimization', 'Vector database', 'Knowledge graphs']
    },
    {
      category: 'ORMs & Data Access',
      skills: ['SQLAlchemy ORM']
    },
    {
      category: 'Cloud Platforms',
      skills: ['SAP Business Technology Platform (SAP BTP)', 'Azure cloud services']
    },
    {
      category: 'DevOps & Tooling',
      skills: ['Docker', 'Git (version control)', 'CI/CD pipelines']
    },
    {
      category: 'AI Agents & LLM Orchestration',
      skills: ['OpenAI Agents SDK', 'LangGraph', 'CrewAI', 'Model Context Protocol (MCP)']
    }
  ];
  
  return (
    <section className="skills">
      <h2>Skills</h2>
      <div className="skills-categories">
        {skillCategories.map((category, categoryIndex) => (
          <div key={categoryIndex} className="skill-category">
            <h3 className="category-title">{category.category}</h3>
            <div className="skills-list">
              {category.skills.map((skill, skillIndex) => (
                <span key={skillIndex} className="skill-item">{skill}</span>
              ))}
            </div>
          </div>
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
      <p>Email: deviremesh2002@gmail.com.com</p>
      <p>LinkedIn: https://www.linkedin.com/in/devi-krishna2002/</p>
    </section>
  );
}

function Experience() {
  const experiences = [
    {
      title: 'Software Engineer',
      company: 'Incture Technologies',
      period: '10/2023 – present',
      location: 'Bangalore, India',
      achievements: [
        'Built an AI-powered document extraction system using FastAPI, async workflows, OCR/ICR, and OpenAI APIs to automate Accounts Payable and Sales Order processing, reducing manual data entry by 70–80%.',
        'Developed a multi-document detection and splitting service to handle invoices, purchase orders, and mixed PDFs, generating page-level structured JSON outputs and outperforming legacy solutions.',
        'Implemented RAG-based document extraction using embeddings and semantic search over unstructured documents to enable dynamic prompt routing and high-accuracy template classification.',
        'Improved LLM-based extraction pipelines through prompt tuning and post-processing, achieving near-100% extraction precision across diverse document formats.',
        'Migrated data architecture from MongoDB (PoC) to SAP HANA (production) to support enterprise-scale workloads with improved consistency and performance.',
        'Designed high-throughput async processing workflows using FastAPI background tasks and DB-driven status tracking, improving API responsiveness by 40–60% while enabling real-time processing updates.',
        'Built scalable REST APIs integrating MongoDB and SAP HANA, using Alembic migrations to support safe, zero-downtime schema evolution.',
        'Reduced model training effort by ~95% by standardizing extraction workflows, reusing configurations, and improving operational efficiency.',
        'Collaborated with frontend teams to integrate AI-powered APIs into React-based user interfaces, ensuring low-latency inference and clear UX feedback for document processing workflows.',
        'Conducted PoCs on OCR, ML, and LLM-based extraction techniques, contributing directly to product roadmap decisions and accuracy improvements.'
      ]
    },
    {
      title: 'Data Analyst Intern',
      company: 'Gapblue',
      period: '02/2023 – 05/2023',
      location: 'Kochi, India',
      achievements: [
        'Analyzed historical weather data using Python and Pandas, producing visualizations to support weather trend analysis and forecasting.'
      ]
    },
    {
      title: 'Intern',
      company: 'Siemens, Kalwa works',
      period: '06/2022 – 06/2022',
      location: 'Mumbai, India',
      achievements: [
        'Assisted in calibrating electrical components for quality assurance in the Smart Infrastructure department.'
      ]
    }
  ];

  return (
    <section className="experience">
      <h2>Professional Experience</h2>
      <div className="experience-list">
        {experiences.map((exp, index) => (
          <div key={index} className="experience-item">
            <div className="experience-header">
              <h3>{exp.title}</h3>
              <div className="company-info">
                <span className="company">{exp.company}</span>
                <span className="period">{exp.period}</span>
                <span className="location">{exp.location}</span>
              </div>
            </div>
            <ul className="achievements">
              {exp.achievements.map((achievement, achIndex) => (
                <li key={achIndex}>{achievement}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

function Organizations() {
  const organizations = [
    {
      title: 'Ed Support Volunteer',
      organization: 'Make A Difference',
      period: '08/2024 – 02/2025',
      location: 'Bangalore, India'
    },
    {
      title: 'Membership Coordinator',
      organization: 'IET on campus CET',
      period: '06/2020 – 11/2021',
      location: 'Trivandrum, India',
      achievements: ['Organized a variety of activities, competitions, and events']
    }
  ];

  return (
    <section className="organizations">
      <h2>Organizations</h2>
      <div className="organizations-list">
        {organizations.map((org, index) => (
          <div key={index} className="organization-item">
            <div className="organization-header">
              <h3>{org.title}</h3>
              <div className="organization-info">
                <span className="organization">{org.organization}</span>
                <span className="period">{org.period}</span>
                <span className="location">{org.location}</span>
              </div>
            </div>
            {org.achievements && (
              <ul className="achievements">
                {org.achievements.map((achievement, achIndex) => (
                  <li key={achIndex}>{achievement}</li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

function Publications() {
  const publications = [
    {
      title: 'Denoising Autoencoder for the Removal of Noise in Brain MR Images',
      venue: 'IEEE'
    }
  ];

  return (
    <section className="publications">
      <h2>Publications</h2>
      <div className="publications-list">
        {publications.map((pub, index) => (
          <div key={index} className="publication-item">
            <h3>{pub.title}</h3>
            <p className="venue">{pub.venue}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Awards() {
  const awards = [
    {
      title: 'High Impact Squad',
      organization: 'Incture Technologies',
      date: '12/12/2025'
    },
    {
      title: 'Best Paper Award',
      organization: 'International Conference on Control, Communication and Computing 2023',
      date: '21/05/2023'
    }
  ];

  return (
    <section className="awards">
      <h2>Awards</h2>
      <div className="awards-list">
        {awards.map((award, index) => (
          <div key={index} className="award-item">
            <h3>{award.title}</h3>
            <div className="award-info">
              <span className="organization">{award.organization}</span>
              <span className="date">{award.date}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default App;