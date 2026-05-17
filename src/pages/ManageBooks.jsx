import { useState, useEffect } from 'react';
import axios from 'axios';
import BookForm from '../components/BookForm';

const ManageBooks = () => {
    const [books, setBooks] = useState([]);

    // 1. Helper function to refresh data
    const loadData = async () => {
        try {
            const response = await axios.get('http://localhost/book-shop-system/api/get_books.php');
            setBooks(response.data);
        } catch (error) {
            console.error("Error refreshing books:", error);
        }
    };

    // 2. Initial data fetch with proper cleanup
    useEffect(() => {
        let isMounted = true;

        const fetchBooks = async () => {
            try {
                const response = await axios.get('http://localhost/book-shop-system/api/get_books.php');
                if (isMounted) {
                    setBooks(response.data);
                }
            } catch (error) {
                if (isMounted) {
                    console.error("Error fetching books:", error);
                }
            }
        };

        fetchBooks();

        return () => {
            isMounted = false;
        };
    }, []);

    // 3. Delete function with improved error feedback
    const deleteBook = async (id) => {
        if (window.confirm("Are you sure you want to delete this book from the active registry?")) {
            try {
                const response = await axios.post('http://localhost/book-shop-system/api/delete_books.php', { id });
                
                if (response.data.status === "success") {
                    alert(response.data.message);
                    loadData(); // Refresh the data matrix
                } else {
                    alert("Error: " + response.data.message);
                }
            } catch (error) {
                console.error("Delete failed:", error);
                alert("Failed to delete book. Check if it's linked to an active user order transaction.");
            }
        }
    };

    return (
        <div className="container-fluid p-4 p-lg-5">
            <div className="row g-4 lg-gap-5">
                {/* Left Side: The Structural Entry Form */}
                <div className="col-lg-4">
                    <BookForm onRefresh={loadData} />
                </div>

                {/* Right Side: The Glassmorphic Inventory List Data Matrix */}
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
                        <div className="card-header border-bottom border-secondary border-opacity-20 bg-transparent d-flex justify-content-between align-items-center py-4 px-4">
                            <div>
                                <h4 className="mb-0 text-white fw-bold">Library Inventory</h4>
                                <small className="text-white-50 font-monospace small">Live storage records</small>
                            </div>
                            <button 
                                onClick={loadData} 
                                className="btn btn-sm px-3 font-monospace d-flex align-items-center gap-2 refresh-btn"
                                style={{
                                    border: '1px solid rgba(241, 196, 15, 0.3)',
                                    color: '#f1c40f',
                                    background: 'rgba(241, 196, 15, 0.05)',
                                    borderRadius: '20px',
                                    fontSize: '0.8rem'
                                }}
                            >
                                <i className="fa-solid fa-arrows-rotate"></i> Sync Registry
                            </button>
                        </div>
                        
                        <div className="card-body p-0">
                            <div className="table-responsive">
                                <table className="table table-hover align-middle mb-0" style={{ color: '#e0e0e0' }}>
                                    <thead style={{ background: 'rgba(255,255,255,0.02)' }}>
                                        <tr className="border-bottom border-secondary border-opacity-20 text-white-50 small font-monospace" style={{ fontSize: '0.8rem' }}>
                                            <th className="ps-4 py-3 fw-medium">BOOK METADATA DETAILS</th>
                                            <th className="py-3 fw-medium">CATEGORY</th>
                                            <th className="py-3 fw-medium">UNIT PRICE</th>
                                            <th className="text-center py-3 fw-medium" style={{ width: '100px' }}>ACTIONS</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {books.length > 0 ? (
                                            books.map((book) => (
                                                <tr key={book.id} className="border-bottom border-secondary border-opacity-10 inventory-row">
                                                    <td className="ps-4 py-3">
                                                        <div className="d-flex align-items-center">
                                                            <div className="position-relative me-3 shadow" style={{ width: '45px', height: '65px', flexShrink: 0 }}>
                                                                <img
                                                                    src={book.image_url || 'https://placehold.co/45x65/1e1e24/fff?text=No+Cover'}
                                                                    alt={book.title}
                                                                    className="rounded img-fluid w-100 h-100"
                                                                    style={{ objectFit: 'cover', border: '1px solid rgba(255,255,255,0.08)' }}
                                                                    onError={(e) => { e.target.src = 'https://placehold.co/45x65/1e1e24/fff?text=Error'; }}
                                                                />
                                                            </div>
                                                            <div className="text-truncate" style={{ maxWidth: '280px' }}>
                                                                <div className="fw-bold text-white lh-sm mb-1 text-truncate" title={book.title}>{book.title}</div>
                                                                <small className="text-white-50 font-monospace d-block text-truncate" style={{ fontSize: '0.75rem' }}>By {book.author}</small>
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td>
                                                        <span 
                                                            className="badge font-monospace"
                                                            style={{
                                                                fontSize: '0.7rem',
                                                                background: 'rgba(255, 255, 255, 0.05)',
                                                                color: '#b3b3b3',
                                                                border: '1px solid rgba(255, 255, 255, 0.1)',
                                                                padding: '0.45em 0.75em'
                                                            }}
                                                        >
                                                            {book.category}
                                                        </span>
                                                    </td>
                                                    <td>
                                                        <span className="font-monospace fw-bold" style={{ color: '#2ecc71', fontSize: '0.95rem' }}>
                                                            ₹{parseFloat(book.price).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                                                        </span>
                                                    </td>
                                                    <td className="text-center">
                                                        <button
                                                            onClick={() => deleteBook(book.id)}
                                                            className="btn border-0 p-2 trash-btn transition-all"
                                                            style={{ 
                                                                color: 'rgba(231, 76, 60, 0.65)',
                                                                background: 'transparent',
                                                                borderRadius: '8px'
                                                            }}
                                                            title="Purge From Core Storage"
                                                        >
                                                            <i className="fa-solid fa-trash-can" style={{ fontSize: '1rem' }}></i>
                                                        </button>
                                                    </td>
                                                </tr>
                                            ))
                                        ) : (
                                            <tr>
                                                <td colSpan="4" className="text-center py-5 text-white-50 opacity-40">
                                                    <div className="d-flex flex-column align-items-center justify-content-center">
                                                        <i className="fa-solid fa-inbox mb-3 opacity-50" style={{ fontSize: '2.5rem', color: '#f1c40f' }}></i>
                                                        <span className="font-monospace small">Data array empty. No books registered on node cluster.</span>
                                                    </div>
                                                </td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Component Embedded Interactive Animation Rules */}
            <style>{`
                .refresh-btn {
                    transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
                }
                .refresh-btn:hover {
                    background: #f1c40f !important;
                    color: #121214 !important;
                    transform: translateY(-1px);
                    box-shadow: 0 4px 12px rgba(241, 196, 15, 0.2);
                }
                .refresh-btn:active {
                    transform: translateY(0);
                }
                .inventory-row {
                    transition: background-color 0.15s ease;
                }
                .inventory-row:hover {
                    background-color: rgba(255, 255, 255, 0.015) !important;
                }
                .trash-btn {
                    transition: all 0.2s ease;
                }
                .trash-btn:hover {
                    color: #e74c3c !important;
                    background: rgba(231, 76, 60, 0.1) !important;
                }
            `}</style>
        </div>
    );
};

export default ManageBooks;