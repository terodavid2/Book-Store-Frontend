import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
    // Get current location to highlight the active link
    const location = useLocation();

    const isActive = (path) => {
        return location.pathname === path 
            ? "nav-link active fw-bold position-relative text-white" 
            : "nav-link text-white-50 transition-all";
    };

    return (
        <nav 
            className="navbar navbar-expand-lg navbar-dark shadow-lg py-3 sticky-top"
            style={{
                background: '#121214',
                borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
                backdropFilter: 'blur(10px)',
                WebkitBackdropFilter: 'blur(10px)'
            }}
        >
            <div className="container-fluid px-4 px-lg-5">
                {/* Brand Logo */}
                <Link className="navbar-brand d-flex align-items-center" to="/">
                    <span className="fs-4 me-2">📚</span>
                    <span className="fw-bold tracking-tight text-white" style={{ letterSpacing: '0.5px' }}>
                        BookHeaven 
                        <span 
                            className="badge ms-2 font-monospace" 
                            style={{
                                fontSize: '0.62rem',
                                background: 'rgba(241, 196, 15, 0.15)',
                                color: '#f1c40f',
                                border: '1px solid rgba(241, 196, 15, 0.3)',
                                verticalAlign: 'middle',
                                padding: '0.4em 0.65em'
                            }}
                        >
                            ADMIN
                        </span>
                    </span>
                </Link>

                {/* Mobile Toggle Trigger Button */}
                <button
                    className="navbar-toggler border-0 shadow-none p-2"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#adminNavbar"
                    aria-controls="adminNavbar"
                    aria-expanded="false"
                    aria-label="Toggle navigation"
                >
                    <span className="navbar-toggler-icon" style={{ filter: 'invert(1) sepia(1) saturate(5) hue-rotate(5deg)' }}></span>
                </button>

                {/* Navbar Links Context Layer */}
                <div className="collapse navbar-collapse" id="adminNavbar">
                    <ul className="navbar-nav ms-auto mb-2 mb-lg-0 align-items-center gap-1 gap-lg-2 mt-3 mt-lg-0">
                        {/* Dashboard Router Path Link */}
                        <li className="nav-item">
                            <Link className={isActive("/")} to="/">
                                <i className="fa-solid fa-chart-line me-2 opacity-70"></i>Dashboard
                                {location.pathname === "/" && (
                                    <span className="position-absolute bottom-0 start-0 w-100 d-none d-lg-block" style={{ height: '2px', background: '#f1c40f' }}></span>
                                )}
                            </Link>
                        </li>

                        {/* Inventory Catalog Management Router Path Link */}
                        <li className="nav-item">
                            <Link className={isActive("/manage-books")} to="/manage-books">
                                <i className="fa-solid fa-book me-2 opacity-70"></i>Manage Books
                                {location.pathname === "/manage-books" && (
                                    <span className="position-absolute bottom-0 start-0 w-100 d-none d-lg-block" style={{ height: '2px', background: '#f1c40f' }}></span>
                                )}
                            </Link>
                        </li>

                        {/* Customer Ledger Directory Router Path Link */}
                        <li className="nav-item">
                            <Link className={isActive("/customers")} to="/customers">
                                <i className="fa-solid fa-users me-2 opacity-70"></i>Customers
                                {location.pathname === "/customers" && (
                                    <span className="position-absolute bottom-0 start-0 w-100 d-none d-lg-block" style={{ height: '2px', background: '#f1c40f' }}></span>
                                )}
                            </Link>
                        </li>
                       
                        {/* Structural Layout Divider Vector line for Desktop Layout views */}
                        <div className="vr mx-2 d-none d-lg-block text-secondary opacity-20" style={{ height: '24px' }}></div>

                        {/* Frontend Web Gateway Redirection Link */}
                        <li className="nav-item ms-lg-2 mt-2 mt-lg-0 w-100 w-lg-auto">
                            <a
                                href="http://localhost/book-shop-system/user/index.php"
                                target="_blank"
                                rel="noreferrer"
                                className="btn btn-sm px-4 font-monospace d-flex align-items-center justify-content-center gap-2 transition-all w-100 w-lg-auto"
                                style={{
                                    border: '1px solid rgba(255, 255, 255, 0.15)',
                                    color: '#ffffff',
                                    borderRadius: '20px',
                                    background: 'rgba(255, 255, 255, 0.02)',
                                    fontSize: '0.82rem',
                                    paddingTop: '0.5rem',
                                    paddingBottom: '0.5rem'
                                }}
                                onMouseOver={(e) => { 
                                    e.currentTarget.style.background = '#ffffff'; 
                                    e.currentTarget.style.color = '#121214'; 
                                }}
                                onMouseOut={(e) => { 
                                    e.currentTarget.style.background = 'rgba(255, 255, 255, 0.02)'; 
                                    e.currentTarget.style.color = '#ffffff'; 
                                }}
                            >
                                <i className="fa-solid fa-eye" style={{ fontSize: '0.85rem' }}></i> View Shop
                            </a>
                        </li>
                    </ul>
                </div>
            </div>

            {/* Micro CSS animation layer style overrides */}
            <style>{`
                .nav-link {
                    padding: 0.5rem 1rem !important;
                    font-size: 0.92rem;
                    transition: color 0.2s ease;
                }
                .nav-link:hover {
                    color: #f1c40f !important;
                }
                .navbar-toggler:focus {
                    box-shadow: none !important;
                }
            `}</style>
        </nav>
    );
};

export default Navbar;