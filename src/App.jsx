import { HashRouter, Routes, Route } from 'react-router-dom'
import { ThemeProvider } from './context/ThemeContext'
import Home from './pages/Home'
import ProjectDetail from './pages/ProjectDetail'
import FigmaKit from './pages/FigmaKit'
import DashKit from './pages/DashKit'
import Ibank from './pages/Ibank'
import McpDashboard from './pages/McpDashboard'
import Positivus from './positivus/Landing'

function App() {
  return (
    <ThemeProvider>
      <HashRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/project/:id" element={<ProjectDetail />} />
          <Route path="/figma-kit" element={<FigmaKit />} />
          <Route path="/dashboard-kit" element={<DashKit />} />
          <Route path="/ibank" element={<Ibank />} />
          <Route path="/mcp-dashboard" element={<McpDashboard />} />
          <Route path="/positivus" element={<Positivus />} />
        </Routes>
      </HashRouter>
    </ThemeProvider>
  )
}

export default App
