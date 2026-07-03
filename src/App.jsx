import { ThemeProvider } from './themes/ThemeContext'
import Nav        from './components/Nav'
import Hero       from './components/Hero'
import Projects   from './components/Projects'
import Skills     from './components/Skills'
import Experience from './components/Experience'
import Blog       from './components/Blog'
import Contact    from './components/Contact'
import Footer     from './components/Footer'

export default function App() {
  return (
    <ThemeProvider>
      <div style={{ minHeight: '100vh' }}>
        <Nav />
        <main>
          <Hero />
          <Projects />
          <Skills />
          <Experience />
          <Blog />
          <Contact />
        </main>
        <Footer />
      </div>
    </ThemeProvider>
  )
}
