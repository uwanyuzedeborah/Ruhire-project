import React, { useEffect, useState } from 'react';
import API from '../services/api';
import CorsList from './CorsList';
import { useNavigate } from 'react-router-dom';

function Dashboard() {
  const [cors, setCors] = useState([]);
  const navigate = useNavigate();
  const role = localStorage.getItem('role');

  useEffect(() => {
    const fetchCors = async () => {
      const { data } = await API.get('/cors');
      setCors(data);
    };
    fetchCors();
  }, []);

  return (
    <div>
      <h2>Dashboard</h2>
      <p>Total cors: {cors.length}</p>
      {role === 'manager' && (
        <button onClick={() => navigate('/add-cors')}>Add New Cors</button>
      )}
      <CorsList cors={cors} />
    </div>
  );
}

export default Dashboard;
