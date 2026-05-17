import { useState, useEffect } from 'react';
import axios from 'axios';

const CustomerTable = () => {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const refreshData = async () => {
    try {
      const response = await axios.get('http://localhost/book-shop-system/api/get_customers.php');
      setCustomers(response.data);
    } catch (err) {
      console.error("Manual refresh failed:", err);
    }
  };

  useEffect(() => {
    let isMounted = true;

    const loadInitialData = async () => {
      try {
        setLoading(true);
        const response = await axios.get('http://localhost/book-shop-system/api/get_customers.php');
        if (isMounted) {
          setCustomers(response.data);
          setError(null);
        }
      } catch (err) {
        if (isMounted) {
          console.error("Initial fetch error:", err);
          setError("Failed to load customer transactional historical records.");
        }
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    loadInitialData();
    return () => { isMounted = false; };
  }, []); 

 

  if (loading) {
    return (
      <div className="d-flex flex-column align-items-center justify-content-center my-5 p-5">
        <div className="spinner-border mb-3" style={{ color: '#f1c40f', width: '3rem', height: '3rem' }} role="status"></div>
        <span className="text-white-50 font-monospace small">Fetching Registry Matrices...</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="alert bg-danger bg-opacity-10 text-danger border-danger border-opacity-25 rounded-3 p-4 m-3 d-flex align-items-center">
        <i className="fa-solid fa-circle-exclamation fa-2x me-3"></i>
        <div>
          <h6 className="fw-bold mb-1">System Error Interface Flag</h6>
          <span className="small text-white-50">{error}</span>
        </div>
      </div>
    );
  }

  return (
    <div 
      className="card border-0 shadow-lg rounded-4 overflow-hidden"
      style={{
        background: 'rgba(255, 255, 255, 0.02)',
        backdropFilter: 'blur(15px)',
        WebkitBackdropFilter: 'blur(15px)',
        border: '1px solid rgba(255, 255, 255, 0.06)'
      }}
    >
      {/* Header Panel Layout Wrapper */}
      <div className="card-header border-bottom border-secondary border-opacity-20 d-flex justify-content-between align-items-center bg-transparent py-4 px-4">
        <div className="d-flex align-items-center">
          <div 
            className="d-flex align-items-center justify-content-center rounded-3 me-3" 
            style={{ width: '40px', height: '40px', background: 'rgba(241, 196, 15, 0.1)', border: '1px solid rgba(241, 196, 15, 0.2)' }}
          >
            <i className="fa-solid fa-users" style={{ color: '#f1c40f' }}></i>
          </div>
          <div>
            <h5 className="mb-0 text-white fw-bold">Customer Purchase Audit Records</h5>
            <small className="text-white-50 small font-monospace">Unified tracking ledger registry matrix</small>
          </div>
        </div>
        
        <div className="d-flex align-items-center gap-3">
          <button 
            onClick={refreshData} 
            className="btn btn-sm px-3 font-monospace d-flex align-items-center gap-2"
            style={{
              border: '1px solid rgba(241, 196, 15, 0.3)',
              color: '#f1c40f',
              borderRadius: '6px',
              background: 'rgba(241, 196, 15, 0.02)',
              fontSize: '0.8rem'
            }}
            onMouseOver={(e) => { e.currentTarget.style.background = '#f1c40f'; e.currentTarget.style.color = '#121214'; }}
            onMouseOut={(e) => { e.currentTarget.style.background = 'rgba(241, 196, 15, 0.02)'; e.currentTarget.style.color = '#f1c40f'; }}
          >
            <i className="fa-solid fa-arrows-rotate"></i> Sync
          </button>
          <span 
            className="badge px-3 py-2 rounded-2 font-monospace fw-bold text-dark"
            style={{ background: '#f1c40f', fontSize: '0.78rem' }}
          >
            {customers.length} Accounts
          </span>
        </div>
      </div>

      {/* Main Responsive Grid Panel Layout View */}
      <div className="card-body p-0">
        <div className="table-responsive">
          <table className="table table-hover align-middle mb-0" style={{ color: '#e0e0e0' }}>
            <thead style={{ background: 'rgba(255,255,255,0.03)' }}>
              <tr className="border-bottom border-secondary border-opacity-20 text-white-50 small font-monospace" style={{ fontSize: '0.82rem' }}>
                <th className="ps-4 py-3 fw-medium">CLIENT INFORMATION</th>
                <th className="py-3 fw-medium">SECURE EMAIL ENDPOINT</th>
                <th className="py-3 fw-medium">DOCUMENT TRANSACTION HISTORY</th>
                <th className="py-3 fw-medium">REGISTRY DATETIME</th>
         
              </tr>
            </thead>
            <tbody>
              {customers.length > 0 ? (
                customers.map((customer) => (
                  <tr key={customer.id} className="border-bottom border-secondary border-opacity-10" style={{ background: 'transparent' }}>
                    {/* Identity Cell */}
                    <td className="ps-4 py-3.5">
                      <div className="d-flex align-items-center">
                        <div 
                          className="rounded-circle d-flex align-items-center justify-content-center me-3 font-monospace fw-bold"
                          style={{ width: '38px', height: '38px', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', color: '#ffffff', fontSize: '0.85rem' }}
                        >
                          {customer.username ? customer.username.charAt(0).toUpperCase() : 'G'}
                        </div>
                        <div>
                          <div className="fw-bold text-white text-truncate" style={{ maxWidth: '180px' }}>{customer.username}</div>
                          <small className="text-white-50 font-monospace" style={{ fontSize: '0.75rem' }}>UID: #{customer.id}</small>
                        </div>
                      </div>
                    </td>
                    
                    {/* Email Cell */}
                    <td>
                      <span className="font-monospace text-opacity-75 text-truncate d-inline-block" style={{ color: '#3498db', maxWidth: '220px', fontSize: '0.9rem' }}>
                        {customer.email}
                      </span>
                    </td>
                    
                    {/* Books Purchased History Badges Cell */}
                    <td>
                      {customer.purchased_books ? (
                        <div className="d-flex flex-wrap gap-1" style={{ maxWidth: '380px' }}>
                          {customer.purchased_books.split(',').map((book, index) => (
                            <span 
                              key={index} 
                              className="badge font-monospace fw-normal rounded-2 px-2 py-1.5 text-white"
                              style={{ 
                                background: 'rgba(255,255,255,0.03)', 
                                border: '1px solid rgba(255,255,255,0.07)',
                                fontSize: '0.75rem'
                              }}
                            >
                              <i className="fa-solid fa-book me-1.5 opacity-50" style={{ color: '#f1c40f' }}></i>{book.trim()}
                            </span>
                          ))}
                        </div>
                      ) : (
                        <span className="text-white-50 small opacity-50 fst-italic">
                          <i className="fa-solid fa-ban me-1.5"></i>Zero catalog assets held
                        </span>
                      )}
                    </td>
                    
                    {/* Timestamp log */}
                    <td>
                      <span className="text-white-50 font-monospace small" style={{ fontSize: '0.82rem' }}>
                        {customer.created_at || 'No logs registered'}
                      </span>
                    </td>
                    
                    {/* Action Panel Trigger */}
                    <td className="text-center pe-4">
                     
                    </td>
                  </tr>
                ))
              ) : (
                /* Empty row handler context placeholder */
                <tr>
                  <td colSpan="5" className="text-center py-5 rounded-bottom-4">
                    <div className="py-4">
                      <i className="fa-solid fa-folder-open fa-3x mb-3 text-secondary opacity-20"></i>
                      <h6 className="text-white-50 m-0">No entries matched query params</h6>
                      <p className="text-muted small mt-1">Database catalog maps empty fields safely.</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default CustomerTable;