import React, { useState, useMemo } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { deleteUser } from '../redux/userFeatures';
import './UserList.css'; 

const UserList = () => {
    const allUsers = useSelector(state => state.users.list);
    const dispatch = useDispatch();
    const [searchTerm, setSearchTerm] = useState('');
    const [sortKey, setSortKey] = useState('localId');   
    const [sortDirection, setSortDirection] = useState('desc');

    const columns = [

        { key: 'id', label: 'ID', sortable: true }, 
        { key: 'name', label: 'Name', sortable: true },
        { key: 'username', label: 'Username', sortable: true },
        { key: 'email', label: 'Email', sortable: true },
        { key: 'phone', label: 'Phone', sortable: false },
        { key: 'website', label: 'Website', sortable: false },
        { key: 'address', label: 'City', sortable: false },
        { key: 'company', label: 'Company', sortable: true },
    ];

    const sortedUsers = useMemo(() => {
        let sortableUsers = [...allUsers];
        if (sortKey) {
            sortableUsers.sort((a, b) => {
                
                if (sortKey === 'id' || sortKey === 'localId') {
                    const aNum = parseInt(a[sortKey] || 0, 10);
                    const bNum = parseInt(b[sortKey] || 0, 10);
                    
                    if (aNum < bNum) return sortDirection === 'asc' ? -1 : 1;
                    if (aNum > bNum) return sortDirection === 'asc' ? 1 : -1;
                    return 0;
                }

                let aValue;
                let bValue;
                
                if (sortKey === 'company') {
                    aValue = a.company?.name;
                    bValue = b.company?.name;
                } else {
                    aValue = a[sortKey];
                    bValue = b[sortKey];
                }

                aValue = aValue?.toString().toLowerCase() || '';
                bValue = bValue?.toString().toLowerCase() || '';
                
                if (aValue < bValue) return sortDirection === 'asc' ? -1 : 1;
                if (aValue > bValue) return sortDirection === 'asc' ? 1 : -1;
                return 0;
            });
        }
        return sortableUsers;
    }, [allUsers, sortKey, sortDirection]);

    const filteredUsers = useMemo(() => {
        if (!searchTerm) return sortedUsers;
        const lowerCaseSearch = searchTerm.toLowerCase();
        return sortedUsers.filter(user =>
            user.name.toLowerCase().includes(lowerCaseSearch) ||
            user.email.toLowerCase().includes(lowerCaseSearch) ||
            user.username?.toLowerCase().includes(lowerCaseSearch) 
        );
    }, [sortedUsers, searchTerm]);

    const handleSort = (key) => {
        if (!columns.find(col => col.key === key)?.sortable) return;

        if (sortKey === key) {
            setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
        } else {
            setSortKey(key);
            setSortDirection(key === 'id' || key === 'localId' ? 'desc' : 'asc');
        }
    };
    
    const handleDelete = (id) => {
        if (window.confirm('Are you sure you want to delete this user?')) {
            dispatch(deleteUser(id));
        }
    };

    const renderCell = (user, key) => {
        switch (key) {
            case 'id':
                return user.id || 'Local';
            case 'company':
                return user.company?.name || 'N/A';
            case 'address':
                return user.address?.city || 'N/A'; 
            default:
                return user[key] || 'N/A';
        }
    };

    return (
        <div className="user-list-view">
            <h2>User Management Dashboard</h2>
            
            <input
              type="text"
              placeholder="Search by name, email, or username..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
            
            <div className="table-responsive">
                <table className="user-table">
                  <thead>
                    <tr>
                      {columns.map(col => (
                        <th 
                          key={col.key} 
                          onClick={() => handleSort(col.key)} 
                          className={col.sortable ? 'sortable' : ''}
                        >
                          {col.label}
                          {sortKey === col.key && <span>{sortDirection === 'asc' ? ' ▲' : ' ▼'}</span>}
                        </th>
                      ))}
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredUsers.map(user => (
                      <tr key={user.localId}> 
                        {columns.map(col => (
                           <td key={col.key}>{renderCell(user, col.key)}</td>
                        ))}
                        <td className="actions-cell">
                          {/* View */}
                          <Link to={`/user/${user.localId}`} className="action-link view-btn">View</Link>
                          {/* Edit */}
                          <Link to={`/edit/${user.localId}`} className="action-link edit-btn">Edit</Link>
                          {/* Delete */}
                          <button onClick={() => handleDelete(user.localId)} className="action-link delete-btn">Delete</button>
                        </td>
                      </tr>
                    ))}
                    {filteredUsers.length === 0 && <tr><td colSpan={columns.length + 1} className="no-results">No users matched.</td></tr>}
                  </tbody>
                </table>
            </div>
        </div>
    );
};

export default UserList;