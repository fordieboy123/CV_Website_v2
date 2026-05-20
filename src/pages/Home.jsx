import { useState } from 'react'
import profilePhoto from '../assets/profile-photo.png'

function ExpandableSection({
  id,
  title,
  summary,
  expandedTitle,
  expandedText,
}) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <section id={id} className="cv-section">
      <div className="section-heading">
        <h2>{title}</h2>
      </div>

      <div>
        {!isOpen && (
          <p className="section-summary">{summary}</p>
        )}

        {isOpen && (
          <div className="expanded-content">
            {expandedTitle && <h3>{expandedTitle}</h3>}
            <p>{expandedText}</p>
          </div>
        )}

        <button
          className="read-more-button"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? 'Show less' : 'Read more'}
        </button>
      </div>
    </section>
  )
}

function ExperienceSection() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <section id="experience" className="cv-section experience-section">
      <div className="section-heading">
        <h2>Experience</h2>
      </div>

      <div>
        {!isOpen && (
          <p className="section-summary">
            My experience spans regulatory reporting governance, MiFID and SFTR
            oversight, vendor engagement, reporting controls, issue management,
            and delivery of regulatory change.
          </p>
        )}

        {isOpen && (
          <div className="experience-list">
            <article className="experience-item">
              <div className="experience-header">
                <div>
                  <h3>Governance & Oversight Lead — MiFID & SFTR</h3>
                  <p className="experience-company">
                    Asset Management Regulatory Reporting
                  </p>
                </div>

                <p className="experience-meta">
                  October 2025 – Present
                </p>
              </div>

              <ul>
                <li>
                  Lead governance and oversight activity across MiFID and SFTR,
                  running control processes and speaking in governance forums on
                  high-priority issues.
                </li>
                <li>
                  Manage vendor engagement with ARMs and RegTech providers,
                  including Kaizen and DTCC.
                </li>
                <li>
                  Run a MiFID rewrite project involving migration to AWS cloud
                  and prepare for the upcoming MiFID III rewrite.
                </li>
                <li>
                  Work on AI initiatives, including testing tooling that
                  automates regulatory analysis.
                </li>
                <li>
                  Lead work to migrate regulatory data dictionaries onto
                  Confluence to support future AI integration.
                </li>
                <li>
                  Resolved the largest cause of MiFID transaction reporting
                  rejections relating to invalid TVTIC submission.
                </li>
                <li>
                  Support major fixes across post-trade transparency reporting
                  and complex buyer/seller logic issues.
                </li>
              </ul>
            </article>

            <article className="experience-item">
              <div className="experience-header">
                <div>
                  <h3>Regulatory Reporting Project Manager</h3>
                  <p className="experience-company">
                    CIB Regulatory Reporting
                  </p>
                </div>

                <p className="experience-meta">
                  September 2020 - October 2025
                </p>
              </div>

              <ul>
                <li>
                  Worked across MiFID-related regulatory reporting, including
                  RTS 22, RTS 23, Systematic Internaliser assessments, and
                  BaFin query responses.
                </li>
                <li>
                  Reviewed large volumes of regulatory reporting defects,
                  including around 500 defects, supporting prioritisation and
                  issue resolution.
                </li>
                <li>
                  Migrated defect tracking onto a systematic firmwide tool for
                  the CIB business.
                </li>
                <li>
                  Built dashboards for governance and control processes to
                  speed up analysis and improve review timeliness.
                </li>
                <li>
                  Produced management information for reporting oversight and
                  supported control, governance, and process improvement
                  activity.
                </li>
              </ul>
            </article>
          </div>
        )}

        <button
          className="read-more-button"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? 'Show less' : 'Read more'}
        </button>
      </div>
    </section>
  )
}

function ProjectsSection() {
  const projects = [
    {
      title: "MiFID Rewrite Project",
      tag: "Regulatory transformation",
      summary:
        "Running a MiFID rewrite project involving migration to AWS cloud and preparing for the upcoming MiFID III rewrite.",
      details: [
        "Supporting delivery of a major MiFID rewrite project within Asset Management Regulatory Reporting.",
        "Working across regulatory reporting requirements, control processes, issue management, and technology change.",
        "Preparing for the MiFID III rewrite expected to go live next year.",
      ],
    },
    {
      title: "AI-Ready Regulatory Data Dictionaries",
      tag: "AI enablement",
      summary:
        "Leading work to migrate regulatory data dictionaries onto Confluence to support future AI integration.",
      details: [
        "Helping structure regulatory knowledge so it can be used more effectively by future AI-enabled tools.",
        "Working at the intersection of regulatory interpretation, data structure, governance, and workflow improvement.",
        "Supporting the team’s preparation for practical and controlled AI adoption.",
      ],
    },
    {
      title: "Regulatory Analysis Automation",
      tag: "AI tooling",
      summary:
        "Testing AI tooling that automates regulatory analysis and supports more efficient interpretation of regulatory change.",
      details: [
        "Exploring how AI can help regulatory teams analyse obligations and improve productivity.",
        "Focused on safe, practical adoption where governance and control remain central.",
        "Building understanding of how AI tools can be applied in financial services workflows.",
      ],
    },
    {
      title: "MiFID Rejection & Data Quality Fixes",
      tag: "Issue resolution",
      summary:
        "Resolved the largest cause of MiFID transaction reporting rejections relating to invalid TVTIC submission.",
      details: [
        "Identified and resolved a high-impact rejection driver in MiFID transaction reporting.",
        "Contributed to major fixes across post-trade transparency reporting.",
        "Supported progress on complex buyer/seller logic issues within the business.",
      ],
    },
    {
      title: "CIB Defect Tracking Migration",
      tag: "Process improvement",
      summary:
        "Migrated regulatory defect tracking onto a systematic firmwide tool and built governance dashboards.",
      details: [
        "Improved visibility, ownership, and tracking of regulatory reporting defects.",
        "Built dashboards for governance and control processes to speed up analysis and improve review timeliness.",
        "Supported prioritisation and resolution across large volumes of reporting issues.",
      ],
    },
    {
      title: "Interactive CV Website & AI Chatbot",
      tag: "Personal build",
      summary:
        "Building this interactive CV website using React, Vite, Netlify, serverless functions, and Gemini API.",
      details: [
        "Designed the site as an interactive CV rather than a static online resume.",
        "Built a Gemini-powered CV chatbot that answers questions about experience, skills, projects, and career direction.",
        "Planning a role-fit analyser where employers can paste job descriptions and receive tailored insight.",
      ],
    },
  ]

  const [currentProject, setCurrentProject] = useState(0)

  function goToPreviousProject() {
    setCurrentProject((current) =>
      current === 0 ? projects.length - 1 : current - 1
    )
  }

  function goToNextProject() {
    setCurrentProject((current) =>
      current === projects.length - 1 ? 0 : current + 1
    )
  }

  return (
    <section id="projects" className="cv-section projects-section">
      <div className="section-heading">
        <h2>Projects</h2>
      </div>

      <div className="projects-content">
        <div className="project-carousel">
          <div className="project-viewport">
            <div
              className="project-track"
              style={{ transform: `translateX(-${currentProject * 100}%)` }}
            >
              {projects.map((project, index) => (
                <article className="project-slide" key={project.title}>
                  <div className="project-card">
                    <div className="project-card-top">
                      <span className="project-tag">{project.tag}</span>
                      <span className="project-count">
                        {index + 1} / {projects.length}
                      </span>
                    </div>

                    <h3>{project.title}</h3>

                    <p className="project-summary">{project.summary}</p>

                    <ul className="project-details">
                      {project.details.map((detail, detailIndex) => (
                        <li key={detailIndex}>{detail}</li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="project-controls">
            <button type="button" onClick={goToPreviousProject}>
              Previous
            </button>

            <div className="project-dots">
              {projects.map((project, index) => (
                <button
                  key={project.title}
                  type="button"
                  className={index === currentProject ? "active" : ""}
                  onClick={() => setCurrentProject(index)}
                  aria-label={`View project ${index + 1}`}
                />
              ))}
            </div>

            <button type="button" onClick={goToNextProject}>
              Next
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

function Home() {
  const [chatInput, setChatInput] = useState("")
  const [chatMessages, setChatMessages] = useState([
    {
      role: "assistant",
      content: "Hi, I’m Charlie’s CV assistant. Ask me about his experience, projects, skills, career direction, and suitability for technology-focused project or product roles.",
    },
  ])
  const [isLoading, setIsLoading] = useState(false)

  async function sendChatMessage(event) {
    event.preventDefault()

    if (!chatInput.trim()) return

    const userMessage = chatInput.trim()

    setChatMessages((previousMessages) => [
      ...previousMessages,
      { role: "user", content: userMessage },
    ])

    setChatInput("")
    setIsLoading(true)

    try {
      const response = await fetch("/.netlify/functions/cv-chatbot", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ message: userMessage }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || "Chatbot request failed")
      }

      setChatMessages((previousMessages) => [
        ...previousMessages,
        { role: "assistant", content: data.reply },
      ])
    } catch (error) {
      setChatMessages((previousMessages) => [
        ...previousMessages,
        {
          role: "assistant",
          content: "Sorry, the CV chatbot could not respond. Please try again shortly.",
        },
      ])
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <>
      <section id="top" className="page-section hero-section">
        <div className="hero-text">
          <h1>Charlie Ford</h1>

          <h2>
            Project manager working across regulatory reporting, data, controls,
            and technology-focused change.
          </h2>

          <p className="intro-text">
            I am building a career at the intersection of financial services,
            technology, product delivery, and operational improvement. This site
            gives a concise overview of my experience, projects, skills, and
            direction — with an interactive CV chatbot to help explore my profile.
          </p>

          <div className="hero-actions">
            <a href="#chatbot" className="primary-button">
              Ask my CV chatbot
            </a>
          </div>
        </div>

        <div className="hero-image-wrapper">
          <img
            src={profilePhoto}
            alt="Charlie Ford professional profile"
            className="hero-profile-image"
          />
        </div>
      </section>

      <section id="chatbot" className="cv-section chatbot-section">
        <div className="section-heading">
          <h2>CV Chatbot</h2>
        </div>

        <div>
          
          <div className="chatbot-box">
            <div className="chat-messages">
              {chatMessages.map((message, index) => (
                <div key={index} className={`chat-message ${message.role}`}>
                  {message.content}
                </div>
              ))}

              {isLoading && (
                <div className="chat-message assistant">
                  Thinking...
                </div>
              )}
            </div>

            <form className="chat-form" onSubmit={sendChatMessage}>
              <input
                type="text"
                value={chatInput}
                onChange={(event) => setChatInput(event.target.value)}
                placeholder="Type here..."
              />

              <button type="submit" disabled={isLoading}>
                Send
              </button>
            </form>
          </div>
        </div>
      </section>

      <ExpandableSection
        id="about"
        title="About me"
        summary="I work in regulatory reporting governance and oversight, with experience across MiFID, SFTR, controls, vendor engagement, and technology-enabled change."
        expandedTitle="Career profile"
        expandedText="I currently work in Asset Management Regulatory Reporting, leading governance and oversight activity across MiFID and SFTR. My role combines regulatory knowledge, control processes, stakeholder management, vendor engagement, issue resolution, and technology-focused delivery. I am increasingly focused on the intersection of financial services, AI adoption, data structure, workflow improvement, and product-style delivery. My long-term direction is to work closer to strategic tools for AI adoption, particularly in large financial institutions where governance, controls, regulatory understanding, and practical implementation all matter."
      />

      <ExperienceSection />

      <ProjectsSection />

      <section id="skills" className="cv-section">
        <div className="section-heading">
            <h2>Skills</h2>
        </div>

        <div>
            <div className="skills-grid">
            <div className="skill-card">
                <div className="skill-card-header">
                <div className="skill-icon">📊</div>
                <h3>Regulatory reporting</h3>
                </div>
                <p>
                MiFID RTS 22, RTS 1 & 2, SFTR, Swiss transaction reporting,
                post-trade transparency, transaction reporting, and governance
                oversight.
                </p>
            </div>

            <div className="skill-card">
                <div className="skill-card-header">
                <div className="skill-icon">🛡️</div>
                <h3>Governance & controls</h3>
                </div>
                <p>
                Control processes, issue escalation, governance forums, reporting
                oversight, defect management, and regulatory data quality improvement.
                </p>
            </div>

            <div className="skill-card">
                <div className="skill-card-header">
                <div className="skill-icon">🤝</div>
                <h3>Delivery & stakeholders</h3>
                </div>
                <p>
                Project tracking, structured problem solving, vendor engagement,
                cross-functional coordination, and communication across business,
                technology, operations, and control teams.
                </p>
            </div>

            <div className="skill-card">
                <div className="skill-card-header">
                <div className="skill-icon">💻</div>
                <h3>Technology & data</h3>
                </div>
                <p>
                Highly proficient in Excel, Tableau, Alteryx, and Jira, with personal
                experience in SQL, Python, and R. Currently building with React, Vite,
                Netlify, serverless functions, GitHub, and Gemini API.
                </p>
            </div>

            <div className="skill-card">
                <div className="skill-card-header">
                <div className="skill-icon">✨</div>
                <h3>AI adoption</h3>
                </div>
                <p>
                Testing AI-enabled regulatory analysis tools, using Copilot-style tools
                to improve productivity, and supporting regulatory data dictionary
                migration to enable future AI integration.
                </p>
            </div>

            <div className="skill-card">
                <div className="skill-card-header">
                <div className="skill-icon">⚡</div>
                <h3>Working style</h3>
                </div>
                <p>
                Clear communication, fast learning, proactive problem solving,
                stakeholder management, and the ability to connect business problems
                with practical technology-enabled solutions.
                </p>
            </div>
            </div>
        </div>
        </section>

      <section id="contact" className="cv-section">
        <div className="section-heading">
          <h2>Contact</h2>
        </div>

        <div>
          <p>
            Email:{' '}
            <a href="mailto:ford.charlie10@gmail.com">
              ford.charlie10@gmail.com
            </a>
          </p>
          
          <p>
            Phone:{' '}
            <a href="tel:+447957208014">
              +44 7957 208014
            </a>
          </p>
        </div>
      </section>
    </>
  )
}

export default Home