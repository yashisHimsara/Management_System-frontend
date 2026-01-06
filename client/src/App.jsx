import { BrowserRouter as Router, Routes, Route, NavLink } from 'react-router-dom';
import { FaUserFriends, FaLaptopCode, FaProjectDiagram, FaChartPie } from 'react-icons/fa';
import Dashboard from './pages/Dashboard';
import PersonnelList from './pages/PersonnelList';
import SkillCatalog from './pages/SkillCatalog';
import ProjectList from './pages/ProjectList';
import ProjectDetail from './pages/ProjectDetail';

function App() {
  return (
    <Router>
      <div className="app-container">
        {/* Sidebar */}
        <nav style={{ width: '250px', background: 'white', borderRight: '1px solid #E5E7EB', display: 'flex', flexDirection: 'column' }}>
          <div style={{ padding: '1.5rem', borderBottom: '1px solid #E5E7EB' }}>
            <h1 style={{ fontSize: '1.25rem', fontWeight: 'bold', color: 'var(--primary)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <FaProjectDiagram />
              ConsultPro
            </h1>
          </div>
          <div style={{ padding: '1rem', flex: 1 }}>
            <NavItem to="/" icon={<FaChartPie />} label="Dashboard" />
            <NavItem to="/personnel" icon={<FaUserFriends />} label="Personnel" />
            <NavItem to="/skills" icon={<FaLaptopCode />} label="Skills" />
            <NavItem to="/projects" icon={<FaProjectDiagram />} label="Projects" />
          </div>
        </nav>

        {/* Main Content */}
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/personnel" element={<PersonnelList />} />
            <Route path="/skills" element={<SkillCatalog />} />
            <Route path="/projects" element={<ProjectList />} />
            <Route path="/projects/:id" element={<ProjectDetail />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

function NavItem({ to, icon, label }) {
  return (
    <NavLink
      to={to}
      style={({ isActive }) => ({
        display: 'flex',
        alignItems: 'center',
        gap: '0.75rem',
        padding: '0.75rem 1rem',
        marginBottom: '0.5rem',
        borderRadius: '0.5rem',
        color: isActive ? 'var(--primary)' : 'var(--text-secondary)',
        background: isActive ? '#EEF2FF' : 'transparent',
        fontWeight: isActive ? 600 : 500,
        transition: 'all 0.2s',
      })}
    >
      {icon}
      {label}
    </NavLink>
  );
}

export default App;
