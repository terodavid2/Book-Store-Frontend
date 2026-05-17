import { useState } from 'react';
import axios from 'axios';

const BookForm = ({ onRefresh }) => {
    const [title, setTitle] = useState('');
    const [author, setAuthor] = useState('');
    const [price, setPrice] = useState('');
    const [category, setCategory] = useState('');
    const [image, setImage] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();

        // Packaging key-value binary pairs into a data instance payload container
        const data = new FormData();
        data.append('title', title);
        data.append('author', author);
        data.append('price', price);
        data.append('category', category);
        data.append('image', image);

        try {
            const response = await axios.post(
                'http://localhost/book-shop-system/api/add_books.php', 
                data,
                { headers: { 'Content-Type': 'multipart/form-data' } }
            );

            alert(response.data.message);
            
            // Reset state machine hooks values
            setTitle(''); 
            setAuthor(''); 
            setPrice(''); 
            setCategory('');
            setImage(null);
            
            // Safely clears file tracking node input DOM element sub-trees
            e.target.reset(); 
            
            if (onRefresh) onRefresh();
        } catch (error) {
            const serverMessage = error.response?.data?.message || "Check your XAMPP connection";
            alert("Upload Failed: " + serverMessage);
            console.error("Full Error:", error);
        }
    };

    return (
        <div 
            className="card border-0 shadow-lg position-relative overflow-hidden p-4 rounded-4" 
            style={{ 
                background: 'rgba(255, 255, 255, 0.02)',
                backdropFilter: 'blur(15px)',
                WebkitBackdropFilter: 'blur(15px)',
                border: '1px solid rgba(255, 255, 255, 0.06)'
            }}
        >
            {/* Upper Section Branding Accent Tag */}
            <div className="d-flex align-items-center mb-4 pb-2 border-bottom border-secondary border-opacity-20">
                <div 
                    className="d-flex align-items-center justify-content-center rounded-3 me-3" 
                    style={{ width: '42px', height: '42px', background: 'rgba(241, 196, 15, 0.12)', border: '1px solid rgba(241, 196, 15, 0.25)' }}
                >
                    <i className="fa-solid fa-book-medical" style={{ color: '#f1c40f', fontSize: '1.2rem' }}></i>
                </div>
                <div>
                    <h5 className="m-0 text-white fw-bold">Add New Repository Entry</h5>
                    <small className="text-white-50 small">Register catalog inventory assets</small>
                </div>
            </div>

            <form onSubmit={handleSubmit} className="row g-3">
                {/* Title Input Control Node */}
                <div className="col-12">
                    <div className="input-group">
                        <span className="input-group-text bg-transparent text-secondary border-secondary border-opacity-20" style={{ width: '42px', justifyContent: 'center' }}>
                            <i className="fa-solid fa-heading"></i>
                        </span>
                        <input 
                            type="text"
                            className="form-control bg-dark bg-opacity-20 border-secondary border-opacity-20 text-white shadow-none placeholder-secondary py-2" 
                            placeholder="Book Title" 
                            value={title} 
                            onChange={e => setTitle(e.target.value)} 
                            required 
                        />
                    </div>
                </div>

                {/* Author Input Control Node */}
                <div className="col-md-6">
                    <div className="input-group">
                        <span className="input-group-text bg-transparent text-secondary border-secondary border-opacity-20" style={{ width: '42px', justifyContent: 'center' }}>
                            <i className="fa-solid fa-feather"></i>
                        </span>
                        <input 
                            type="text"
                            className="form-control bg-dark bg-opacity-20 border-secondary border-opacity-20 text-white shadow-none placeholder-secondary py-2" 
                            placeholder="Author Name" 
                            value={author} 
                            onChange={e => setAuthor(e.target.value)} 
                        />
                    </div>
                </div>

                {/* Price Valuation Field Control Box Node */}
                <div className="col-md-6">
                    <div className="input-group">
                        <span className="input-group-text bg-transparent text-secondary border-secondary border-opacity-20 fw-bold" style={{ width: '42px', justifyContent: 'center' }}>
                            ₱
                        </span>
                        <input 
                            type="number" 
                            step="0.01"
                            className="form-control bg-dark bg-opacity-20 border-secondary border-opacity-20 text-white shadow-none placeholder-secondary py-2 font-monospace" 
                            placeholder="Price (PHP)" 
                            value={price} 
                            onChange={e => setPrice(e.target.value)} 
                            required 
                        />
                    </div>
                </div>

                {/* Genre Taxonomy Class Tag Group Identifier Node */}
                <div className="col-12">
                    <div className="input-group">
                        <span className="input-group-text bg-transparent text-secondary border-secondary border-opacity-20" style={{ width: '42px', justifyContent: 'center' }}>
                            <i className="fa-solid fa-tags"></i>
                        </span>
                        <input 
                            type="text"
                            className="form-control bg-dark bg-opacity-20 border-secondary border-opacity-20 text-white shadow-none placeholder-secondary py-2" 
                            placeholder="Genre / Category" 
                            value={category} 
                            onChange={e => setCategory(e.target.value)} 
                        />
                    </div>
                </div>
                
                {/* File Binary Blob Input Block Wrapper Group */}
                <div className="col-12">
                    <div className="p-3 rounded-3" style={{ background: 'rgba(255, 255, 255, 0.01)', border: '1px dashed rgba(255,255,255,0.08)' }}>
                        <label className="form-label small fw-semibold tracking-wide m-0 mb-2" style={{ color: '#f1c40f' }}>
                            <i className="fa-regular fa-image me-1"></i> Book Cover Image Resource (JPG / PNG)
                        </label>
                        <input 
                            type="file" 
                            accept="image/*" 
                            className="form-control bg-transparent border-secondary border-opacity-20 text-white-50 font-monospace small" 
                            onChange={e => setImage(e.target.files[0])} 
                            required 
                        />
                    </div>
                </div>
                
                {/* Trigger Action Submission Button Node Control */}
                <div className="col-12 mt-4">
                    <button 
                        type="submit" 
                        className="btn w-100 py-2.5 fw-bold text-dark border-0 rounded-3 font-monospace transition-all"
                        style={{ 
                            background: '#f1c40f',
                            boxShadow: '0 4px 15px rgba(241, 196, 15, 0.2)',
                            fontSize: '0.95rem'
                        }}
                        onMouseOver={(e) => e.currentTarget.style.background = '#f39c12'}
                        onMouseOut={(e) => e.currentTarget.style.background = '#f1c40f'}
                    >
                        <i className="fa-solid fa-plus-circle me-2"></i>Append Document Entry
                    </button>
                </div>
            </form>
        </div>
    );
};

export default BookForm;