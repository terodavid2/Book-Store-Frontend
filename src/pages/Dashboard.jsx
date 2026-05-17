import { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

const Dashboard = () => {
    const [stats, setStats] = useState({
        totalBooks: 0,
        totalCustomers: 0,
        recentActivity: []
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchDashboardData = async () => {
            try {
                const booksRes = await axios.get('http://localhost/book-shop-system/api/get_books.php');
                const customersRes = await axios.get('http://localhost/book-shop-system/api/get_customers.php');
                
                setStats({
                    totalBooks: booksRes.data.length || 0,
                    totalCustomers: customersRes.data.length || 0,
                    recentActivity: customersRes.data.slice(0, 5) // Last 5 registered customers
                });
            } catch (err) {
                console.error("Dashboard data load error:", err);
            } finally {
                setLoading(false);
            }
        };

        fetchDashboardData();
    }, []);

    if (loading) {
        return (
            <div className="d-flex flex-column align-items-center justify-content-center my-5 p-5">
                <div className="spinner-border mb-3" style={{ color: '#f1c40f', width: '3rem', height: '3rem' }} role="status"></div>
                <span className="text-white-50 font-monospace small">Assembling System Framework Metrics...</span>
            </div>
        );
    }

    return (
        <div className="container-fluid p-4 p-lg-5">
            {/* Branding Welcome Accent Dashboard Row */}
            <div className="row mb-4">
                <div className="col">
                    <h2 className="text-white fw-bold tracking-tight">Admin Executive Dashboard</h2>
                    <p className="text-white-50 small font-monospace">Core infrastructure matrix overview of BookHeaven System</p>
                </div>
            </div>

            {/* Metrics Analytics Cards Row */}
            <div className="row g-4 mb-5">
                {/* Total Books Grid Module */}
                <div className="col-md-4">
                    <div 
                        className="card border-0 shadow-lg rounded-4 h-100" 
                        style={{ 
                            background: 'rgba(255, 255, 255, 0.02)',
                            backdropFilter: 'blur(15px)',
                            WebkitBackdropFilter: 'blur(15px)',
                            border: '1px solid rgba(255, 255, 255, 0.06)'
                        }}
                    >
                        <div className="card-body d-flex align-items-center p-4">
                            <div 
                                className="rounded-3 d-flex align-items-center justify-content-center me-4"
                                style={{ width: '56px', height: '56px', background: 'rgba(241, 196, 15, 0.1)', border: '1px solid rgba(241, 196, 15, 0.2)' }}
                            >
                                <i className="fa-solid fa-book fs-4" style={{ color: '#f1c40f' }}></i>
                            </div>
                            <div>
                                <h6 className="text-white-50 font-monospace small mb-1">TOTAL CATALOG ENTRIES</h6>
                                <h2 className="mb-0 text-white fw-bold font-monospace">{stats.totalBooks}</h2>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Total Customers Grid Module */}
                <div className="col-md-4">
                    <div 
                        className="card border-0 shadow-lg rounded-4 h-100" 
                        style={{ 
                            background: 'rgba(255, 255, 255, 0.02)',
                            backdropFilter: 'blur(15px)',
                            WebkitBackdropFilter: 'blur(15px)',
                            border: '1px solid rgba(255, 255, 255, 0.06)'
                        }}
                    >
                        <div className="card-body d-flex align-items-center p-4">
                            <div 
                                className="rounded-3 d-flex align-items-center justify-content-center me-4"
                                style={{ width: '56px', height: '56px', background: 'rgba(52, 152, 219, 0.1)', border: '1px solid rgba(52, 152, 219, 0.2)' }}
                            >
                                <i className="fa-solid fa-users fs-4" style={{ color: '#3498db' }}></i>
                            </div>
                            <div>
                                <h6 className="text-white-50 font-monospace small mb-1">SECURED USER PROFILES</h6>
                                <h2 className="mb-0 text-white fw-bold font-monospace">{stats.totalCustomers}</h2>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Live Node System Health Token Status */}
                <div className="col-md-4">
                    <div 
                        className="card border-0 shadow-lg rounded-4 h-100" 
                        style={{ 
                            background: 'rgba(255, 255, 255, 0.02)',
                            backdropFilter: 'blur(15px)',
                            WebkitBackdropFilter: 'blur(15px)',
                            border: '1px solid rgba(255, 255, 255, 0.06)'
                        }}
                    >
                        <div className="card-body d-flex align-items-center p-4">
                            <div 
                                className="rounded-3 d-flex align-items-center justify-content-center me-4"
                                style={{ width: '56px', height: '56px', background: 'rgba(46, 204, 113, 0.1)', border: '1px solid rgba(46, 204, 113, 0.2)' }}
                            >
                                <i className="fa-solid fa-circle-check fs-4" style={{ color: '#2ecc71' }}></i>
                            </div>
                            <div>
                                <h6 className="text-white-50 font-monospace small mb-1">XAMPP RUNTIME SYSTEM</h6>
                                <h2 className="mb-0 fw-bold font-monospace" style={{ color: '#2ecc71' }}>ONLINE</h2>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Table Matrix Logs and Quick Actions Panel Grid */}
            <div className="row g-4">
                {/* Recent Accounts Database Query Render Matrix */}
                <div className="col-lg-8">
                    <div 
                        className="card border-0 shadow-lg rounded-4 overflow-hidden" 
                        style={{ 
                            background: 'rgba(255, 255, 255, 0.02)',
                            backdropFilter: 'blur(15px)',
                            WebkitBackdropFilter: 'blur(15px)',
                            border: '1px solid rgba(255, 255, 255, 0.06)'
                        }}
                    >
                        <div className="card-header border-bottom border-secondary border-opacity-20 bg-transparent py-4 px-4">
                            <h5 className="mb-0 text-white fw-bold">Recent Account Onboarding Log</h5>
                            <small className="text-white-50 font-monospace small">Latest 5 active server account listings</small>
                        </div>
                        <div className="card-body p-0">
                            <div className="table-responsive">
                                <table className="table table-hover align-middle mb-0" style={{ color: '#e0e0e0' }}>
                                    <thead style={{ background: 'rgba(255,255,255,0.02)' }}>
                                        <tr className="border-bottom border-secondary border-opacity-20 text-white-50 small font-monospace" style={{ fontSize: '0.8rem' }}>
                                            <th className="ps-4 py-3 fw-medium">CLIENT ACC_NAME</th>
                                            <th className="py-3 fw-medium">EMAIL ENDPOINT</th>
                                            <th className="py-3 fw-medium">DATETIME MOUNTED</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {stats.recentActivity.length > 0 ? (
                                            stats.recentActivity.map((user) => (
                                                <tr key={user.id} className="border-bottom border-secondary border-opacity-10">
                                                    <td className="ps-4 py-3">
                                                        <div className="fw-bold text-white">{user.username}</div>
                                                        <small className="text-white-50 font-monospace" style={{ fontSize: '0.72rem' }}>UID: #{user.id}</small>
                                                    </td>
                                                    <td>
                                                        <span className="font-monospace" style={{ color: '#3498db', fontSize: '0.88rem' }}>{user.email}</span>
                                                    </td>
                                                    <td>
                                                        <span className="text-white-50 font-monospace small" style={{ fontSize: '0.8rem' }}>{user.created_at || 'No logs registered'}</span>
                                                    </td>
                                                </tr>
                                            ))
                                        ) : (
                                            <tr>
                                                <td colSpan="3" className="text-center py-4 text-white-50 small font-monospace fst-italic opacity-50">
                                                    Zero activity signals matching active table fields.
                                                </td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Macro Interaction Control Array Panel */}
                <div className="col-lg-4">
                    <div 
                        className="card border-0 shadow-lg rounded-4 p-2" 
                        style={{ 
                            background: 'rgba(255, 255, 255, 0.02)',
                            backdropFilter: 'blur(15px)',
                            WebkitBackdropFilter: 'blur(15px)',
                            border: '1px solid rgba(255, 255, 255, 0.06)'
                        }}
                    >
                        <div className="card-header bg-transparent border-0 pt-4 pb-2 px-3">
                            <h5 className="mb-0 text-white fw-bold">System Quick Links</h5>
                            <small className="text-white-50 font-monospace small">Route traversal action bindings</small>
                        </div>
                        <div className="card-body d-grid gap-2">
                            {/* Route Add Book Link */}
                            <Link 
                                to="/manage-books" 
                                className="btn text-start p-3 font-monospace d-flex align-items-center justify-content-between action-card"
                                style={{ border: '1px solid rgba(241, 196, 15, 0.25)', color: '#f1c40f', background: 'rgba(241, 196, 15, 0.02)', borderRadius: '12px' }}
                            >
                                <span><i className="fa-solid fa-plus-circle me-2"></i> Deploy Catalog Asset</span>
                                <i className="fa-solid fa-arrow-right-long opacity-50 small"></i>
                            </Link>

                            {/* Route Manage Customers Link */}
                            <Link 
                                to="/customers" 
                                className="btn text-start p-3 font-monospace d-flex align-items-center justify-content-between action-card"
                                style={{ border: '1px solid rgba(52, 152, 219, 0.25)', color: '#3498db', background: 'rgba(52, 152, 219, 0.02)', borderRadius: '12px' }}
                            >
                                <span><i className="fa-solid fa-user-gear me-2"></i> Audit Profile Matrices</span>
                                <i className="fa-solid fa-arrow-right-long opacity-50 small"></i>
                            </Link>

                            {/* View Front-end Live Index Link */}
                            <a 
                                href="http://localhost/book-shop-system/user/index.php" 
                                target="_blank"
                                rel="noreferrer"
                                className="btn text-start p-3 font-monospace d-flex align-items-center justify-content-between action-card"
                                style={{ border: '1px solid rgba(255, 255, 255, 0.12)', color: '#ffffff', background: 'rgba(255, 255, 255, 0.01)', borderRadius: '12px' }}
                            >
                                <span><i className="fa-solid fa-arrow-up-right-from-square me-2"></i> Launch User Gateway</span>
                                <i className="fa-solid fa-arrow-right-long opacity-50 small"></i>
                            </a>
                        </div>
                    </div>
                </div>
            </div>

            {/* Hover UI Action Class Bindings */}
            <style>{`
                .action-card {
                    transition: transform 0.2s ease, background 0.2s ease !important;
                }
                .action-card:hover {
                    transform: translateX(4px);
                    background: rgba(255, 255, 255, 0.04) !important;
                }
            `}</style>
        </div>
    );
};

export default Dashboard;