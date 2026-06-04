import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import SuperAdminLayout from './layouts/SuperAdminLayout';
import Dashboard from './pages/SuperAdmin/Dashboard';
import SchoolManagement from './pages/SuperAdmin/SchoolManagement';
import AdminLayout from './layouts/AdminLayout';
import AcademicYears from './pages/Admin/AcademicYears';
import Classes from './pages/Admin/Classes';
import Students from './pages/Admin/Students';
import Violations from './pages/Admin/Violations';
import Counselings from './pages/Admin/Counselings';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        
        {/* Super Admin Routes */}
        <Route path="/superadmin" element={<SuperAdminLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="schools" element={<SchoolManagement />} />
        </Route>
        
        {/* School Admin Routes */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<div className="text-xl font-bold">Dashboard Admin Sekolah (WIP)</div>} />
          <Route path="academic-years" element={<AcademicYears />} />
          <Route path="classes" element={<Classes />} />
          <Route path="students" element={<Students />} />
          <Route path="violations" element={<Violations />} />
          <Route path="counselings" element={<Counselings />} />
        </Route>

        {/* Redirect root to login for now */}
        <Route path="/" element={<Navigate to="/login" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
