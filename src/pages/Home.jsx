import { useState } from 'react'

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
            <h3>{expandedTitle}</h3>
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

function Home() {
  const [chatInput, setChatInput] = useState("")
  const [chatMessages, setChatMessages] = useState([
    {
      role: "assistant",
      content: "Hi, I’m Charlie’s CV assistant. Ask me about his experience, projects, skills, or career direction.",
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
      </section>

      <section id="chatbot" className="cv-section chatbot-section">
        <div className="section-heading">
          <h2>CV Chatbot</h2>
        </div>

        <div>
          <p className="section-summary">
            Ask my CV assistant about my experience, projects, skills, career
            direction, and suitability for technology-focused project or product
            roles.
          </p>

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
                placeholder="Ask about Charlie’s experience, projects, or skills..."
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
        summary="I am a financial services professional with experience in regulatory reporting, project management, stakeholder engagement, and process improvement."
        expandedText="My career so far has focused on working within complex financial services environments where accuracy, controls, and delivery discipline matter. I have developed experience across regulatory reporting, issue management, stakeholder coordination, and operational change, while increasingly building my interest in technology, data, AI, and product-focused delivery. I am particularly motivated by work that improves how teams operate, simplifies complex processes, and uses technology to solve practical business problems."
      />

      <ExpandableSection
        id="experience"
        title="Experience"
        summary="My experience includes regulatory reporting delivery, control-focused change, stakeholder management, and project coordination within a global banking environment."
        expandedText="I have worked across regulatory reporting and project management responsibilities, including MiFID-related reporting, systematic internaliser assessments, regulatory query responses, defect management, management information production, and process improvement initiatives. This has involved coordinating across teams, understanding regulatory requirements, managing competing priorities, and helping turn complex issues into structured delivery plans. I have also built tools and tracking approaches to improve visibility, ownership, and execution across regulatory reporting workstreams."
      />

      <ExpandableSection
        id="projects"
        title="Projects"
        summary="My projects include regulatory delivery improvements, process tracking tools, technical learning, and early-stage work on AI-enabled career and productivity tools."
        expandedText="My project work has included designing a sprint item tracker for regulatory defect management, supporting responses to regulatory queries, reviewing large volumes of reporting defects, and producing management information for reporting oversight. Outside of my core role, I am developing a CV website, exploring AI chatbot integration, and building technical skills across data, automation, and product development. These projects reflect my broader aim to combine financial services experience with technology-driven problem solving."
      />

      <section id="skills" className="cv-section">
        <div className="section-heading">
          <h2>Skills</h2>
        </div>

        <div>
          <p className="section-summary">
            I bring a mix of project delivery, regulatory knowledge, stakeholder
            management, analytical thinking, and growing technical capability.
          </p>

          <div className="skills-grid">
            <div className="skill-card">
              <h3>Delivery</h3>
              <p>
                Project coordination, prioritisation, issue tracking, process
                improvement.
              </p>
            </div>

            <div className="skill-card">
              <h3>Financial services</h3>
              <p>
                Regulatory reporting, controls, governance, MiFID-related
                processes.
              </p>
            </div>

            <div className="skill-card">
              <h3>Technology</h3>
              <p>
                React, Git, GitHub, data tools, automation, AI-enabled workflows.
              </p>
            </div>

            <div className="skill-card">
              <h3>People</h3>
              <p>
                Stakeholder management, communication, collaboration, structured
                problem solving.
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
          <p className="section-summary">
            I am open to conversations about project management, product roles,
            technology-focused change, data, AI, and financial services
            opportunities.
          </p>

          <p>
            Email:{' '}
            <a href="mailto:ford.charlie10@gmail.com">
              ford.charlie10@gmail.com
            </a>
          </p>
        </div>
      </section>
    </>
  )
}

export default Home