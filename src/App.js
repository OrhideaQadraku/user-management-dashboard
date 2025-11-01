import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchAllUsers } from './redux/userFeatures';
import UserList from './components/UserList';
import UserDetail from './components/UserDetail';
import AddUserForm from './components/AddUserForm';
import EditUserForm from './components/EditUserForm';
import './App.css';


const GlobalStatus = () => {
  const status = useSelector(state => state.users.status);
  const error = useSelector(state => state.users.error);
  if (status === 'loading') return <div className="status-bar loading">Loading data...</div>;
  if (status === 'failed') return <div className="status-bar error">Error: {error}</div>;
  return null;
};

function App() {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchAllUsers()); 
  }, [dispatch]);

  return (
    <Router>
      <div className="app-container">
        <header className="app-header">
          <h1>Add Users here</h1>
          <nav className="nav-bar">
            <Link to="/" className="nav-link">User List</Link>
            <Link to="/add-user" className="nav-link primary-btn">Add New User</Link>
          </nav>
        </header>
        <GlobalStatus />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<UserList />} />
            <Route path="/user/:userId" element={<UserDetail />} />
            <Route path="/add-user" element={<AddUserForm />} />
            <Route path="/edit/:userId" element={<EditUserForm />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}
export default App;