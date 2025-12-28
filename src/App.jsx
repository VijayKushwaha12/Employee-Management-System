import React, { useContext, useEffect, useState } from 'react';
import Login from './Component/Auth/Login';
import EmployeeDashboard from './Component/Dashboard/EmployeeDashboard';
import AdminDashboard from './Component/Dashboard/AdminDashboard';
import { AuthContext } from './Context/AuthProvider';

const App = () => {
  const authdata = useContext(AuthContext);

  const [user, setUser] = useState(null);
  const [loggedInUser, setLoggedInUser] = useState(null);

  useEffect(() => {
    const storedUser = localStorage.getItem('loggedInUser');
    if (storedUser) {
      const userData = JSON.parse(storedUser);
      setUser(userData.role);
      setLoggedInUser(userData.data || null);
    }
  }, []);

  const handelLogin = (email, password) => {
    if (email === 'admin@12.com' && password === '123') {
      setUser('admin');
      setLoggedInUser(null);
      localStorage.setItem(
        'loggedInUser',
        JSON.stringify({ role: 'admin', data: null })
      );
      return;
    }

    const employee = authdata?.employees.find(
      (e) => e.email === email && e.password === password
    );

    if (employee) {
      setUser('employee');
      setLoggedInUser(employee);
      localStorage.setItem(
        'loggedInUser',
        JSON.stringify({ role: 'employee', data: employee })
      );
    } else {
      alert('Invalid Credential');
    }
  };

  const logoutUser = () => {
    localStorage.removeItem('loggedInUser');
    setUser(null);
    setLoggedInUser(null);
  };

  return (
    <>
      {!user && <Login handelLogin={handelLogin} />}

      {user === 'admin' && <AdminDashboard changeUser={logoutUser} />}

      {user === 'employee' && (
        <EmployeeDashboard changeUser={logoutUser} data={loggedInUser} />
      )}
    </>
  );
};

export default App;
