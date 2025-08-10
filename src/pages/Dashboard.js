import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

function Dashboard({ setAuth }) {
  const [weight, setWeight] = useState('');
  const [weights, setWeights] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [error, setError] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [weightLoss, setWeightLoss] = useState(null);
  const [editId, setEditId] = useState(null);
  const [editWeight, setEditWeight] = useState('');
  const navigate = useNavigate();

  const ITEMS_PER_PAGE = 5;

  useEffect(() => {
    // Mock initial data
    const mockWeights = [
      { _id: '1', weight: 80, date: new Date('2023-10-01') },
      { _id: '2', weight: 79, date: new Date('2023-10-02') },
      { _id: '3', weight: 78.5, date: new Date('2023-10-03') },
      { _id: '4', weight: 77, date: new Date('2023-10-04') },
      { _id: '5', weight: 76, date: new Date('2023-10-05') },
      { _id: '6', weight: 75.5, date: new Date('2023-10-06') }
    ];
    setWeights(mockWeights);
    setTotalPages(Math.ceil(mockWeights.length / ITEMS_PER_PAGE));
  }, []);

  const handleAddWeight = (e) => {
    e.preventDefault();
    if (!weight) {
      setError('Please enter a weight');
      return;
    }
    const today = new Date().setHours(0, 0, 0, 0);
    const todayWeights = weights.filter(w => new Date(w.date).setHours(0, 0, 0, 0) === today);
    if (todayWeights.length > 0) {
      setError('Weight already added today');
      return;
    }
    const newWeight = { _id: Date.now().toString(), weight: parseFloat(weight), date: new Date() };
    setWeights([newWeight, ...weights]);
    setWeight('');
    setError('');
    setTotalPages(Math.ceil((weights.length + 1) / ITEMS_PER_PAGE));
  };

  const handleCalculate = () => {
    if (!startDate || !endDate) {
      setError('Please select both dates');
      return;
    }
    const filtered = weights.filter(w => {
      const date = new Date(w.date);
      return date >= new Date(startDate) && date <= new Date(endDate);
    }).sort((a, b) => new Date(a.date) - new Date(b.date));
    if (filtered.length < 2) {
      setError('Need at least 2 weights between dates');
      return;
    }
    const loss = filtered[0].weight - filtered[filtered.length - 1].weight;
    setWeightLoss(loss);
    setError('');
  };

  const handleEdit = (id, currentWeight) => {
    setEditId(id);
    setEditWeight(currentWeight);
  };

  const handleSaveEdit = (id) => {
    setWeights(weights.map(w => (w._id === id ? { ...w, weight: parseFloat(editWeight) } : w)));
    setEditId(null);
    setEditWeight('');
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this weight?')) {
      setWeights(weights.filter(w => w._id !== id));
      setTotalPages(Math.ceil((weights.length - 1) / ITEMS_PER_PAGE));
    }
  };

  const handleLogout = () => {
    setAuth(false);
    navigate('/login');
  };

  const paginatedWeights = weights.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE);

  return (
    <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
      <h1>Weight Loss Management</h1>
      <button onClick={handleLogout} style={{ float: 'right', padding: '5px 10px' }}>Logout</button>

      <h2>Add Weight</h2>
      <form onSubmit={handleAddWeight}>
        <input
          type="number"
          value={weight}
          onChange={(e) => setWeight(e.target.value)}
          placeholder="Enter weight (kg)"
          style={{ padding: '5px', marginRight: '10px' }}
        />
        <button type="submit" style={{ padding: '5px 10px' }}>Add</button>
      </form>
      {error && <p style={{ color: 'red' }}>{error}</p>}

      <h2>Your Weights</h2>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {paginatedWeights.map(w => (
          <li key={w._id} style={{ margin: '10px 0', display: 'flex', justifyContent: 'space-between' }}>
            {editId === w._id ? (
              <>
                <input
                  type="number"
                  value={editWeight}
                  onChange={(e) => setEditWeight(e.target.value)}
                  style={{ padding: '5px' }}
                />
                <button onClick={() => handleSaveEdit(w._id)} style={{ padding: '5px 10px' }}>Save</button>
              </>
            ) : (
              <>
                <span>{w.weight} kg - {new Date(w.date).toLocaleString()}</span>
                <div>
                  <button onClick={() => handleEdit(w._id, w.weight)} style={{ padding: '5px 10px', marginRight: '5px' }}>Edit</button>
                  <button onClick={() => handleDelete(w._id)} style={{ padding: '5px 10px', background: '#e74c3c', color: 'white' }}>Delete</button>
                </div>
              </>
            )}
          </li>
        ))}
      </ul>
      <div style={{ textAlign: 'center' }}>
        <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}>Previous</button>
        <span> Page {page} of {totalPages} </span>
        <button onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages}>Next</button>
      </div>

      <h2>Calculate Weight Loss</h2>
      <div>
        <input
          type="date"
          value={startDate}
          onChange={(e) => setStartDate(e.target.value)}
          style={{ padding: '5px', marginRight: '10px' }}
        />
        <input
          type="date"
          value={endDate}
          onChange={(e) => setEndDate(e.target.value)}
          style={{ padding: '5px', marginRight: '10px' }}
        />
        <button onClick={handleCalculate} style={{ padding: '5px 10px' }}>Calculate</button>
      </div>
      {weightLoss !== null && <p>Weight Loss: {weightLoss} kg</p>}
    </div>
  );
}

export default Dashboard;