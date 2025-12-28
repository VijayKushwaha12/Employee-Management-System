import React from 'react';
import Header from '../../Other/Header';
import CreateTask from './CreateTask';
import AllTaskList from '../../Other/AllTaskList';

const AdminDashboard = () => {
    return (
        <div>
            <Header />
            <CreateTask />
            <AllTaskList />
        </div>
    )
}

export default AdminDashboard