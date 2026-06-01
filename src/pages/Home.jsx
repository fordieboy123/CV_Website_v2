import { useState } from 'react'
import {
  BrainCircuit,
  DatabaseSearch,
  MessagesSquare,
  ShieldCheck,
  Users,
} from 'lucide-react'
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
                  <h3>Governance & Oversight Lead - MiFID & SFTR</h3>
                  <p className="experience-company">
                    Asset Management Regulatory Reporting
                  </p>
                </div>

                <p className="experience-meta">
                  October 2025 - Present
                </p>
              </div>

              <ul>
                <li>
                  Lead governance and oversight activity across MiFID and SFTR,
                  running control processes and speaking in governance forums on
                  high-priority issues.
                </li>
                <li>
                  Manage vendor engagement with ARMs and RegTech providers.
                </li>
                <li>
                  Project manage cloud technology migration and regulatory
                  rewrite activity.
                </li>
                <li>
                  Act as an AI thought leader within the team, including
                  leading AI foundations presentation work and supporting
                  proof-of-concept activity using emerging AI technologies.
                </li>
                <li>
                  Lead work to develop a regulatory knowledge base to support
                  future AI integration.
                </li>
                <li>
                  Manage issue resolution across transaction reporting,
                  post-trade transparency, and related control processes,
                  working closely with compliance, legal, operations, trading,
                  and technology teams.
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
                  Worked across MiFID regulatory reporting and managed sprint
                  prioritisation for EMEA CIB Reg Tech.
                </li>
                <li>
                  Reviewed large volumes of regulatory reporting defects,
                  supporting prioritisation, governance, and issue resolution.
                </li>
                <li>
                  Migrated defect tracking onto a systematic firmwide tool for
                  the CIB business.
                </li>
                <li>
                  Built dashboards for governance and control processes to
                  improve review timeliness.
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
        "Project managing cloud technology migration and regulatory rewrite activity.",
      details: [
        "Supporting delivery of regulatory reporting technology change within Asset Management.",
        "Working across regulatory reporting requirements, control processes, issue management, and technology change.",
        "Helping coordinate regulatory rewrite activity with a focus on delivery, controls, and stakeholder alignment.",
      ],
    },
    {
      title: "AI-Ready Regulatory Knowledge Base",
      tag: "AI enablement",
      summary:
        "Leading work to develop a regulatory knowledge base to support future AI integration.",
      details: [
        "Helping structure regulatory knowledge so it can be used more effectively by future AI-enabled tools.",
        "Working at the intersection of regulatory interpretation, data structure, governance, and workflow improvement.",
        "Supporting the team's preparation for practical and controlled AI adoption.",
      ],
    },
    {
      title: "AI Foundations & Regulatory Automation",
      tag: "AI enablement",
      summary:
        "Leading AI foundations work and supporting proof-of-concept activity that explores how emerging AI technologies can improve regulatory analysis.",
      details: [
        "Preparing and leading team-level AI foundations presentation material.",
        "Supporting proof-of-concept work using emerging AI technologies for regulatory analysis and workflow improvement.",
        "Focused on responsible, governed adoption where controls, data quality, and practical implementation remain central.",
      ],
    },
    {
      title: "MiFID Rejection & Data Quality Fixes",
      tag: "Issue resolution",
      summary:
        "Managed resolution of high-priority regulatory reporting defects across data quality, controls, and remediation workstreams.",
      details: [
        "Worked closely with compliance, legal, operations, trading, and technology teams firmwide.",
        "Supported prioritisation, ownership, and remediation planning for reporting defects.",
        "Contributed to improvements across transaction reporting, post-trade transparency, and related control processes.",
      ],
    },
    {
      title: "CIB Defect Tracking Migration",
      tag: "Process improvement",
      summary:
        "Migrated regulatory defect tracking onto a systematic firmwide tool and built governance dashboards.",
      details: [
        "Improved visibility, ownership, and tracking of regulatory reporting defects.",
        "Built dashboards for governance and control processes to improve review timeliness.",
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
  // Draft placeholder endorsement themes. Replace with verified feedback before
  // using the site publicly or professionally.
  const skillEndorsements = [
    {
      title: "Technology-Enabled Change",
      Icon: BrainCircuit,
      accent: "technology",
      description:
        "Combining regulatory experience with growing AI, product and technical fluency.",
      tags: [
        "AI Adoption",
        "RegTech Product Direction",
        "Knowledge Base Creation",
      ],
      feedback:
        "Brings curiosity and energy to responsible technology-led change.",
    },
    {
      title: "Regulatory Reporting & Controls",
      Icon: ShieldCheck,
      accent: "regulatory",
      description:
        "Work across EMEA reporting, governance forums, control oversight, regulatory queries and remediation planning.",
      tags: [
        "Project Management",
        "EMEA Regulatory Reporting",
        "Governance and Controls",
      ],
      feedback:
        "Trusted to translate regulatory risk into clear actions and practical next steps.",
    },
    {
      title: "Data Quality & Problem Solving",
      Icon: DatabaseSearch,
      accent: "data",
      description:
        "Investigating reporting defects, root causes, data quality breaks and remediation priorities.",
      tags: [
        "Data Quality Remediation",
        "Dashboard & MIS",
        "Root-Cause Analysis",
      ],
      feedback:
        "Works past the symptom to clarify root cause, impact and ownership.",
    },
    {
      title: "Stakeholder Management",
      Icon: Users,
      accent: "stakeholder",
      description:
        "Coordinating delivery across operations, technology, vendors, control partners and senior forums.",
      tags: [
        "Cross-Functional Delivery",
        "Vendor Management",
        "Regulator Engagement",
      ],
      feedback:
        "Seen as proactive, reliable and calm when priorities are moving quickly.",
    },
    {
      title: "Communication & Governance",
      Icon: MessagesSquare,
      accent: "communication",
      description:
        "Creating clarity through governance packs, JIRA tracking, Confluence materials and senior updates.",
      tags: [
        "Governance Forums",
        "Executive Reporting",
        "Structured Communication",
      ],
      feedback:
        "Brings structure to ambiguous work and improves visibility.",
    },
  ]

  const chatModes = {
    general: {
      label: "General",
      helper:
        "Ask a question about Charlie's experience, skills, projects, or career direction.",
      placeholder: "Ask about Charlie's experience...",
      suggestedPrompts: [
        "Give me 3 specific examples of Charlie's work.",
        "What roles is Charlie best suited to?",
        "Where is Charlie still developing?",
      ],
    },
    employer: {
      label: "Employer Mode",
      helper:
        "Paste a job description, then click the suggested question or ask your own.",
      placeholder: "Ask for a role-fit review...",
      suggestedPrompts: [
        "Review this job description against Charlie's CV.",
        "What are Charlie's strongest matches for this role?",
        "What gaps should an employer consider?",
      ],
    },
  }

  const [chatMode, setChatMode] = useState("general")
  const [jobDescription, setJobDescription] = useState("")
  const [chatInput, setChatInput] = useState("")
  const [chatMessages, setChatMessages] = useState([
    {
      role: "assistant",
      content: "Hi, I'm Charlie's CV assistant. Ask me about his experience, projects, skills, career direction, and suitability for technology-focused project or product roles.",
    },
  ])
  const [isLoading, setIsLoading] = useState(false)
  const displayedChatMessages = chatMessages.filter(
    (message, index) =>
      !(
        index === 0 &&
        message.role === "assistant" &&
        message.content.includes("CV assistant")
      )
  )

  function changeChatMode(nextMode) {
    if (nextMode === chatMode) return

    setChatMode(nextMode)
    setChatInput("")
    setChatMessages([])
  }

  function applySuggestedPrompt(prompt) {
    setChatInput(prompt)
  }

  async function sendChatMessage(event) {
    event.preventDefault()

    if (!chatInput.trim()) return

    if (chatMode === "employer" && !jobDescription.trim()) {
      setChatMessages((previousMessages) => [
        ...previousMessages,
        {
          role: "assistant",
          content:
            "Please paste the job description first, then I can compare it with Charlie's CV.",
        },
      ])
      return
    }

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
        body: JSON.stringify({
          message: userMessage,
          mode: chatMode,
          jobDescription:
            chatMode === "employer" ? jobDescription.trim() : "",
        }),
      })

      const responseText = await response.text()
      const data = responseText ? JSON.parse(responseText) : {}

      if (!response.ok) {
        throw new Error(
          data.error || `Chatbot request failed (${response.status})`
        )
      }

      setChatMessages((previousMessages) => [
        ...previousMessages,
        { role: "assistant", content: data.reply },
      ])
    } catch (error) {
      const isLocalFunctionMissing = error.message.includes("404")

      setChatMessages((previousMessages) => [
        ...previousMessages,
        {
          role: "assistant",
          content: isLocalFunctionMissing
            ? "The chatbot service is not running on this local server yet. Please restart the local website so the new local function bridge loads, then try again."
            : "Sorry, the CV chatbot could not respond. Please try again shortly.",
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
            direction - with an interactive CV chatbot to help explore my profile.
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

      <section
        id="chatbot"
        className={`cv-section chatbot-section ${chatMode === "employer" ? "employer-mode" : ""}`}
      >
        <div className="section-heading">
          <h2>CV Chatbot</h2>
        </div>

        <div>
          
          <div className={`chatbot-box ${chatMode === "employer" ? "employer-mode" : ""}`}>
            <div className="chat-mode-panel">
              <div className="chat-mode-toggle" aria-label="Choose chatbot mode">
                {Object.entries(chatModes).map(([mode, modeContent]) => (
                  <button
                    key={mode}
                    type="button"
                    className={chatMode === mode ? "active" : ""}
                    onClick={() => changeChatMode(mode)}
                  >
                    {modeContent.label}
                  </button>
                ))}
              </div>

              <p>{chatModes[chatMode].helper}</p>
            </div>

            {chatMode === "employer" && (
              <div className="job-description-panel">
                <textarea
                  id="job-description"
                  value={jobDescription}
                  onChange={(event) => setJobDescription(event.target.value)}
                  placeholder="Paste the job description here..."
                  rows="4"
                />
              </div>
            )}

            {(displayedChatMessages.length > 0 || isLoading) && (
              <div className="chat-messages">
                {displayedChatMessages.map((message, index) => (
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
            )}

            <div className="suggested-question-panel">
              <p>Suggested questions</p>

              <div className="suggested-question-list">
                {chatModes[chatMode].suggestedPrompts.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => applySuggestedPrompt(prompt)}
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </div>

            <form className="chat-form" onSubmit={sendChatMessage}>
              <input
                type="text"
                value={chatInput}
                onChange={(event) => setChatInput(event.target.value)}
                placeholder={chatModes[chatMode].placeholder}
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
        expandedText="I currently work in Asset Management Regulatory Reporting, leading governance and oversight activity across MiFID and SFTR. What excites me most is the chance to connect regulatory expertise with technology-led change: improving controls, shaping clearer workflows, supporting AI adoption, and helping teams turn complex reporting problems into practical delivery. I am building toward roles where financial services knowledge, product thinking, data structure, and responsible AI adoption come together to create better tools for regulated organisations."
      />

      <ExperienceSection />

      <ProjectsSection />

      <section id="skills" className="cv-section">
        <div className="section-heading">
            <h2>Skills & Endorsements</h2>
        </div>

        <div>
            <div className="skills-grid endorsement-grid">
            {skillEndorsements.map((skill) => (
              <article className="skill-card endorsement-card" key={skill.title}>
                <div className="skill-card-header">
                <div className={`skill-icon ${skill.accent}`}>
                  <skill.Icon size={21} strokeWidth={2.2} />
                </div>
                <h3>{skill.title}</h3>
                </div>

                <p>{skill.description}</p>

                <div className="skill-tags" aria-label={`${skill.title} experience areas`}>
                {skill.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                ))}
                </div>

                <div className="endorsement-theme">
                <p className="endorsement-label">Feedback theme</p>
                <p>"{skill.feedback}"</p>
                </div>
              </article>
            ))}
            <div className="legacy-skills" aria-hidden="true">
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
                Leading AI foundations presentation work, supporting
                proof-of-concept activity, and helping prepare for responsible
                AI adoption in regulatory workflows.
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
