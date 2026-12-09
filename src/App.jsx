import { Routes, Route } from 'react-router-dom'
import HomePage from "./pages/HomePage"
import AboutPage from "./pages/AboutPage"
import ContactPage from "./pages/ContactPage"
import Seo from "./components/Seo"
import AppShell from "./components/shell/AppShell"
import ProjectsPage from "./pages/ProjectsPage"
import CaseStudyPage from "./pages/CaseStudyPage"
import CertificationsPage from "./pages/CertificationsPage"
import SkillsPage from "./pages/SkillsPage"
import ExperiencePage from "./pages/ExperiencePage"

// Home, About, Contact, Skills, Experience, Projects and case studies are standalone bento pages; every other page stays inside the sidebar shell until redesigned.
const App = () => (
  <>
  <Seo />
  <Routes>
    <Route path="/" element={<HomePage />} />
    <Route path="/about" element={<AboutPage />} />
    <Route path="/contact" element={<ContactPage />} />
    <Route path="/skills" element={<SkillsPage />} />
    <Route path="/projects" element={<ProjectsPage />} />
    <Route path="/projects/:slug" element={<CaseStudyPage />} />
    <Route path="/experience" element={<ExperiencePage />} />
    <Route
      path="/*"
      element={
        <AppShell>
          <Routes>
            <Route path="/certifications" element={<CertificationsPage />} />
          </Routes>
        </AppShell>
      }
    />
  </Routes>
  </>
)

export default App
