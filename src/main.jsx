import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'

// Import Bootstrap CSS (Ensure you have installed bootstrap via npm or have it in index.html)
// If you want to use the npm version, run: npm install bootstrap
// import 'bootstrap/dist/css/bootstrap.min.css';

// Import Global Styles (if you have an index.css)
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)