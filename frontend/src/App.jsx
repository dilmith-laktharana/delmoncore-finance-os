import React, { useState, useEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  // Authentication State
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loginData, setLoginData] = useState({ username: '', password: '' });
  const [loginError, setLoginError] = useState('');

  // Dashboard Data State
  const [expenses, setExpenses] = useState([]);
  const [formData, setFormData] = useState({ title: '', amount: '', category: 'Food' });

  const fetchExpenses = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/expenses');
      const data = await res.json();
      setExpenses(data);
    } catch (error) {
      console.error("Backend not running!", error);
    }
  };

  useEffect(() => { 
    if (isAuthenticated) {
      fetchExpenses(); 
    }
  }, [isAuthenticated]);

  // Authentication Handlers
  const handleLogin = (e) => {
    e.preventDefault();
    // Demo credentials for the Career Fair presentation
    if (loginData.username === 'admin' && loginData.password === 'admin123') {
      setIsAuthenticated(true);
      setLoginError('');
    } else {
      setLoginError('Invalid credentials. Use admin / admin123');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setLoginData({ username: '', password: '' });
  };

  // Data Handlers
  const handleSubmit = async (e) => {
    e.preventDefault();
    await fetch('http://localhost:5000/api/expenses', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData),
    });
    setFormData({ title: '', amount: '', category: 'Food' });
    fetchExpenses();
  };

  // Calculations
  const total = expenses.reduce((sum, exp) => sum + exp.amount, 0);
  const highestExpense = expenses.length > 0 ? Math.max(...expenses.map(e => e.amount)) : 0;
  
  const getCategoryTotal = (cat) => expenses.filter(e => e.category === cat).reduce((sum, e) => sum + e.amount, 0);
  const getCategoryPercentage = (cat) => total === 0 ? 0 : ((getCategoryTotal(cat) / total) * 100).toFixed(0);

  const categoryStyles = { 
    Food: { color: '#ff9f43', bg: 'rgba(255, 159, 67, 0.15)', icon: '🍔' }, 
    Transport: { color: '#00cfe8', bg: 'rgba(0, 207, 232, 0.15)', icon: '🚕' }, 
    Health: { color: '#ea5455', bg: 'rgba(234, 84, 85, 0.15)', icon: '🏥' }, 
    Other: { color: '#7367f0', bg: 'rgba(115, 103, 240, 0.15)', icon: '📦' } 
  };

  // ==========================================
  // VIEW 1: LOGIN SCREEN
  // ==========================================
  if (!isAuthenticated) {
    return (
      <div className="d-flex align-items-center justify-content-center vh-100" style={{ backgroundColor: '#0f172a', fontFamily: 'system-ui, -apple-system, sans-serif' }}>
        <div className="card border-0 shadow-lg p-5 text-center" style={{ width: '100%', maxWidth: '400px', borderRadius: '1.5rem', backgroundColor: '#1e293b' }}>
          
          {/* Logo pulled straight from the public folder */}
          <img src="/financeos.jpg" alt="Delmoncore Finance OS" className="img-fluid mx-auto mb-4 shadow" style={{ width: '120px', borderRadius: '25%' }} />
          
          <h4 className="text-white fw-bold mb-1">Welcome Back</h4>
          <p className="text-secondary small mb-4">Enter your credentials to access the OS</p>

          {loginError && <div className="alert alert-danger py-2 small fw-bold border-0" style={{ borderRadius: '0.75rem' }}>{loginError}</div>}

          <form onSubmit={handleLogin}>
            <div className="mb-3 text-start">
              <input type="text" className="form-control form-control-lg bg-dark text-white border-secondary shadow-none" placeholder="Username" value={loginData.username}
                onChange={(e) => setLoginData({...loginData, username: e.target.value})} required style={{ borderRadius: '0.75rem' }} />
            </div>
            <div className="mb-4 text-start">
              <input type="password" className="form-control form-control-lg bg-dark text-white border-secondary shadow-none" placeholder="Password" value={loginData.password}
                onChange={(e) => setLoginData({...loginData, password: e.target.value})} required style={{ borderRadius: '0.75rem' }} />
            </div>
            <button type="submit" className="btn btn-primary btn-lg w-100 fw-bold border-0 shadow-sm" style={{ borderRadius: '0.75rem', backgroundColor: '#00cfe8', color: '#0f172a' }}>
              Authenticate
            </button>
          </form>
          
          <div className="mt-4 text-secondary small">
            Secure Demo Environment
          </div>
        </div>
      </div>
    );
  }

  // ==========================================
  // VIEW 2: MAIN DASHBOARD
  // ==========================================
  return (
    <div className="container-fluid py-4" style={{ backgroundColor: '#f8f9fa', minHeight: '100vh', fontFamily: 'system-ui, -apple-system, sans-serif' }}>
      <div className="container-xxl">
        
        {/* Navbar / Header */}
        <div className="d-flex justify-content-between align-items-center mb-5 pb-3 border-bottom">
          <div className="d-flex align-items-center gap-3">
            <img src="/financeos.jpg" alt="Logo" style={{ width: '45px', borderRadius: '10px' }} className="shadow-sm" />
            <div>
              <h3 className="fw-bolder mb-0" style={{ color: '#2b3445', letterSpacing: '-0.5px' }}>
                Delmoncore <span style={{ color: '#7367f0' }}>Finance OS</span>
              </h3>
              <small className="text-muted fw-semibold">Admin Session Active | Live Environment</small>
            </div>
          </div>
          
          {/* Top Right Controls */}
          <div className="d-flex align-items-center gap-3">
            <span className="badge bg-success bg-opacity-10 text-success border border-success px-3 py-2 rounded-pill d-none d-md-inline-block">
              ● Database Connected
            </span>
            <button onClick={handleLogout} className="btn btn-outline-danger rounded-pill px-4 fw-bold shadow-sm" style={{ borderRadius: '0.75rem' }}>
              Sign Out
            </button>
          </div>
        </div>

        <div className="row g-4">
          
          {/* LEFT COLUMN: Controls & Form */}
          <div className="col-xl-4 col-lg-5">
            {/* Main Stat Card */}
            <div className="card border-0 text-white mb-4 p-4 shadow-sm" style={{ borderRadius: '1.25rem', background: 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)' }}>
              <h6 className="text-uppercase text-secondary fw-bold mb-3 tracking-wide" style={{ letterSpacing: '1px' }}>Total Outflow</h6>
              <h1 className="display-4 fw-bolder mb-0">${total.toFixed(2)}</h1>
              <div className="mt-3 pt-3 border-top border-secondary d-flex justify-content-between">
                <small className="text-secondary">Highest Tx: <strong className="text-white">${highestExpense.toFixed(2)}</strong></small>
                <small className="text-secondary">Records: <strong className="text-white">{expenses.length}</strong></small>
              </div>
            </div>

            {/* Input Form Card */}
            <div className="card border-0 shadow-sm p-4" style={{ borderRadius: '1.25rem' }}>
              <h5 className="fw-bold mb-4" style={{ color: '#2b3445' }}>+ Log Transaction</h5>
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label text-muted small fw-bold">Description</label>
                  <input type="text" className="form-control form-control-lg bg-light border-0 shadow-none" placeholder="e.g. Server Hosting" value={formData.title}
                    onChange={(e) => setFormData({...formData, title: e.target.value})} required style={{ borderRadius: '0.75rem' }} />
                </div>
                <div className="mb-3">
                  <label className="form-label text-muted small fw-bold">Amount ($)</label>
                  <input type="number" className="form-control form-control-lg bg-light border-0 shadow-none" placeholder="0.00" value={formData.amount}
                    onChange={(e) => setFormData({...formData, amount: parseFloat(e.target.value) || ''})} required style={{ borderRadius: '0.75rem' }} />
                </div>
                <div className="mb-4">
                  <label className="form-label text-muted small fw-bold">Category</label>
                  <select className="form-select form-select-lg bg-light border-0 shadow-none" value={formData.category} onChange={(e) => setFormData({...formData, category: e.target.value})} style={{ borderRadius: '0.75rem' }}>
                    <option value="Food">Food & Dining</option>
                    <option value="Transport">Transportation</option>
                    <option value="Health">Health & Wellness</option>
                    <option value="Other">Other Expenses</option>
                  </select>
                </div>
                <button type="submit" className="btn btn-dark btn-lg w-100 fw-bold" style={{ borderRadius: '0.75rem', backgroundColor: '#2b3445' }}>
                  Execute Transaction
                </button>
              </form>
            </div>
          </div>

          {/* RIGHT COLUMN: Analytics & Data Table */}
          <div className="col-xl-8 col-lg-7">
            {/* Visual Analytics Row */}
            <div className="row g-4 mb-4">
              {['Food', 'Transport', 'Health', 'Other'].map(cat => (
                <div className="col-md-6" key={cat}>
                  <div className="card border-0 shadow-sm p-3 h-100" style={{ borderRadius: '1rem' }}>
                    <div className="d-flex justify-content-between align-items-center mb-2">
                      <span className="fw-bold" style={{ color: '#2b3445' }}>{categoryStyles[cat].icon} {cat}</span>
                      <span className="fw-bolder">${getCategoryTotal(cat).toFixed(2)}</span>
                    </div>
                    <div className="progress" style={{ height: '6px', borderRadius: '10px', backgroundColor: '#e9ecef' }}>
                      <div className="progress-bar" style={{ width: `${getCategoryPercentage(cat)}%`, backgroundColor: categoryStyles[cat].color }}></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Data Table */}
            <div className="card border-0 shadow-sm p-4" style={{ borderRadius: '1.25rem' }}>
              <div className="d-flex justify-content-between align-items-center mb-4">
                <h5 className="fw-bold mb-0" style={{ color: '#2b3445' }}>Recent Activity</h5>
              </div>
              
              <div className="table-responsive">
                <table className="table table-borderless align-middle mb-0">
                  <thead>
                    <tr className="text-muted small text-uppercase" style={{ letterSpacing: '0.5px' }}>
                      <th className="pb-3 fw-semibold">Item</th>
                      <th className="pb-3 fw-semibold">Category</th>
                      <th className="pb-3 fw-semibold">Date</th>
                      <th className="pb-3 text-end fw-semibold">Amount</th>
                    </tr>
                  </thead>
                  <tbody>
                    {expenses.slice().reverse().map((exp) => (
                      <tr key={exp.id} style={{ borderBottom: '1px solid #f1f3f5' }}>
                        <td className="py-3 fw-bold" style={{ color: '#2b3445' }}>{exp.title}</td>
                        <td className="py-3">
                          <span className="px-3 py-1 fw-semibold rounded-pill" style={{ backgroundColor: categoryStyles[exp.category].bg, color: categoryStyles[exp.category].color, fontSize: '0.85rem' }}>
                            {categoryStyles[exp.category].icon} {exp.category}
                          </span>
                        </td>
                        <td className="py-3 text-muted small fw-medium">{exp.date}</td>
                        <td className="py-3 text-end fw-bolder fs-6" style={{ color: '#2b3445' }}>-${exp.amount.toFixed(2)}</td>
                      </tr>
                    ))}
                    {expenses.length === 0 && (
                      <tr><td colSpan="4" className="text-center py-5 text-muted fw-medium">System idle. Awaiting transaction data.</td></tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}

export default App;