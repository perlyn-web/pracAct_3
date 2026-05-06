import { Link, Routes, Route } from 'react-router-dom'
import './App.css'

function Home() {
  return (
    <section className="page">
      <h1>Home</h1>
      <p>Welcome to the routing demo. Click the links to change pages without reloading.</p>
    </section>
  )
}

function About() {
  return (
    <section className="page">
      <h1>About</h1>
      <p>This page shows how <code>Routes</code> and <code>Route</code> work together.</p>
    </section>
  )
}

function Contact() {
  return (
    <section className="page">
      <h1>Contact</h1>
      <p>Client-side routing keeps the app fast and avoids full page reloads.</p>
    </section>
  )
}

function App() {
  return (
    <div className="app-shell">
      <nav className="nav-bar">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
      </nav>

      <main className="content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
