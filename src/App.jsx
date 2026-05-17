import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import ManageBooks from './pages/ManageBooks';
import CustomerTable from './components/CustomerTable'; // Added this

function App() {
  return (
    <Router>
      <Navbar />
      <div className="container mt-4">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/manage-books" element={<ManageBooks />} />
          <Route path="/customers" element={<CustomerTable />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;