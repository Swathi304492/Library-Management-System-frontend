import React from 'react';
import {BrowserRouter as Router, Routes, Route, Link} from 'react-router-dom';

import BookList from "./components/BookList";
import './App.css';
import IssueBook from './components/IssueBook';
import IssueHistory from './components/IssueHistory';

function App() {
  return (
  <Router>
    <div className='app'>
      <h1 className='app-title'>Library Management System</h1>
    </div>
     <nav className="nav">
          <Link to="/">Books</Link>
          <Link to="/issue">Issue Book</Link>
          <Link to="/history">Issue History</Link>  
     </nav>
     <Routes>
          <Route path="/" element={<BookList />} />
          <Route path="/issue" element={<IssueBook/>}/>
          <Route path="/history" element={<IssueHistory/>}/>
      </Routes>
  </Router>
  );
}

export default App;
