import './App.css'
import Home from './pages/Home'

function App() {
  return (
    <div className="site">
      <header className="navbar">
        <a href="#top" className="logo">Charlie Ford</a>

        <nav>
          <a href="#chatbot">CV Chatbot</a>
          <a href="#about">About</a>
          <a href="#experience">Experience</a>
          <a href="#projects">Projects</a>
          <a href="#skills">Skills & Endorsements</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main className="content">
        <Home />
      </main>
    </div>
  )
}

export default App
