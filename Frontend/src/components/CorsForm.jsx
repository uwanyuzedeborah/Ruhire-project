import React, { useState } from 'react';
import API from '../services/api';
import { useNavigate } from 'react-router-dom';

function CorsForm() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async () => {
    try {
      await API.post('/cors', { title, description });
      navigate('/dashboard');
    } catch (err) {
      alert('Failed to add cors');
    }
  };

  return (
    <div>
      <h2>Add New Cors</h2>
      <input placeholder="Title" onChange={(e) => setTitle(e.target.value)} />
      <input placeholder="Description" onChange={(e) => setDescription(e.target.value)} />
      <button onClick={handleSubmit}>Save</button>
    </div>
  );
}

export default CorsForm;
